// Regras do Gerador de NPCs. Não mexe na página; a tela fica em npcs/interface.js.
// Dados: dados/profissoes.js (gerado das tabelas do vault) e dados/npcs.js (níveis do local).
//
// Ordem do sorteio: idade -> ramo (Tabela Geral × nível do local, ou Classe Social se a família
// foi escolhida) -> família (combinando com o ramo) -> profissão (ajustada à idade) -> tempo de
// ofício -> patamar e classe -> espécie, personalidade e descritores.

import { BOATOS } from '../dados/aventuras.js';
import { CLASSES } from '../dados/classes.js';
import { AGES, DESCRIPTORS, FAMILY, PERSONALITIES } from '../dados/caracteristicas.js';
import { SPECIES } from '../dados/especies.js';
import {
  AFFINITY_WEIGHTS,
  CLASS_HINTS,
  DEFAULT_LEVEL,
  DEVOTED_PROFESSIONS,
  FAMILY_BRANCH_BASE,
  LEVELS,
  NAVAL_BRANCH,
  ORGANIZATION_AFFINITY,
  ORGANIZATION_CHANCE,
  RUMOR_COUNT_D6
} from '../dados/npcs.js';
import { ARCONTES, DEVOTION_CHANCE, ORGANIZATIONS, ORGANIZATION_STATUS } from '../dados/personagem.js';
import { detailsText, generateDetails } from '../aventureiros/detalhes.js';
import {
  AGE_RULES,
  ALWAYS_CLASSED,
  ALWAYS_CLASSED_BRANCHES,
  BRANCHES,
  BRANCHES_BY_FAMILY,
  CAREER_DICE,
  CAREER_STAGES,
  NPC_TIERS,
  RUMOR_TRUTH
} from '../dados/profissoes.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';
import { joinList } from '../nucleo/texto.js';

export const RANDOM = 'random';
export const COMMON_ONLY = 'comum'; // patamar: só gente comum
export const NONE = 'none';
const COMMON_TIER = NPC_TIERS[0].name;
const isSet = (value) => value !== undefined && value !== null && value !== '' && value !== RANDOM;

const BRANCH_BY_ID = new Map(BRANCHES.map((b) => [b.id, b]));
const PROFESSION_INDEX = new Map(
  BRANCHES.flatMap((branch) => branch.professions.map((p) => [p.name, { ...p, branch: branch.id }]))
);
export const branchById = (id) => BRANCH_BY_ID.get(id) ?? null;
export const professionByName = (name) => PROFESSION_INDEX.get(name) ?? null;
export const levelById = (id) => LEVELS.find((l) => l.id === id) ?? LEVELS.find((l) => l.id === DEFAULT_LEVEL);

const ageIndex = (age) => AGES.findIndex((a) => a.name === age);

// Quem nunca é Comum (Patamar do NPC): ramos e profissões marcados na nota.
export const alwaysClassed = (name) =>
  ALWAYS_CLASSED.includes(name) || ALWAYS_CLASSED_BRANCHES.includes(professionByName(name)?.branch);

// ---------------------------------------------------------------- ramo e família

// Ramos permitidos: sem o naval, se a opção estiver desligada; sem os de aventureiros, se for só gente comum.
function allowedBranches(options) {
  return BRANCHES.filter(
    (b) =>
      (options.naval !== false || b.id !== NAVAL_BRANCH) &&
      (options.tier !== COMMON_ONLY || !ALWAYS_CLASSED_BRANCHES.includes(b.id))
  );
}

export function branchWeight(branch, level) {
  return branch.weight * (level.branches[branch.id] ?? 1);
}

// Com a família escolhida, o ramo sai da coluna dela em Classe Social e Profissão (1d8);
// sem ela, da Tabela Geral com os pesos do nível do local.
function pickBranch(options, level, family, random) {
  const allowed = allowedBranches(options);
  if (isSet(options.branch) && allowed.some((b) => b.id === options.branch)) return branchById(options.branch);
  if (family) {
    const column = BRANCHES_BY_FAMILY[family].filter((id) => allowed.some((b) => b.id === id));
    if (column.length) return branchById(random.pick(column));
  }
  return random.weighted(allowed, (b) => branchWeight(b, level));
}

export function familyWeight(familyName, branchId, level) {
  const i = FAMILY.findIndex((f) => f.name === familyName);
  const inColumn = BRANCHES_BY_FAMILY[familyName].filter((id) => id === branchId).length;
  return (level.family[i] ?? 0) * (FAMILY_BRANCH_BASE + inColumn);
}

function pickFamily(branchId, level, random) {
  const names = FAMILY.map((f) => f.name);
  return random.weighted(names, (name) => familyWeight(name, branchId, level)) ?? random.pick(names);
}

// ---------------------------------------------------------------- profissão

// Uma profissão só cabe na idade de quem a exerce (Profissões com idade, em Tempo de Ofício).
// Se não cabe, troca pela de quem é mais velho ou mais novo, até caber.
export function fitProfessionToAge(name, age, random = defaultRandom) {
  const original = name;
  const target = ageIndex(age);
  for (let guard = 0; guard < 6; guard++) {
    const rule = AGE_RULES[name];
    if (!rule || target < 0 || rule.ages.includes(age)) break;
    const older = target > Math.max(...rule.ages.map(ageIndex));
    const options = older ? rule.older : rule.younger;
    if (!options.length) break;
    name = random.pick(options);
  }
  return { name, changedFrom: name !== original ? original : null };
}

function professionWeight(profession, level, options) {
  let weight = profession.weight * (level.professions?.[profession.name] ?? 1);
  if (options.tier === COMMON_ONLY && alwaysClassed(profession.name)) weight = 0;
  return weight;
}

function rollProfession(branch, level, options, random) {
  const pool = branch.professions;
  return (
    random.weighted(pool, (p) => professionWeight(p, level, options)) ??
    random.pick(pool.filter((p) => options.tier !== COMMON_ONLY || !alwaysClassed(p.name))) ??
    random.pick(pool)
  );
}

// ---------------------------------------------------------------- tempo de ofício

export function rollCareer(age, random = defaultRandom) {
  const dice = CAREER_DICE.find((d) => d.age === age) ?? CAREER_DICE[1];
  const roll = Math.min(CAREER_STAGES.length, random.int(1, dice.die) + dice.bonus);
  return { roll, dice: `1d${dice.die}${dice.bonus ? `+${dice.bonus}` : ''}`, ...CAREER_STAGES[roll - 1] };
}

// ---------------------------------------------------------------- patamar e classe

export function pickTier(profession, choice, random = defaultRandom) {
  const forced = alwaysClassed(profession);
  if (choice === COMMON_ONLY) return COMMON_TIER;
  if (isSet(choice) && NPC_TIERS.some((t) => t.name === choice)) {
    return forced && choice === COMMON_TIER ? NPC_TIERS[1].name : choice;
  }
  const tier = random.weighted(NPC_TIERS, (t) => t.weight).name;
  return forced && tier === COMMON_TIER ? NPC_TIERS[1].name : tier;
}

const normalize = (text) => text.toLowerCase();

// Classe de quem tem patamar: pelo nome da profissão (classe ou arquétipo), por CLASS_HINTS, ou sorteada.
export function classFor(profession, random = defaultRandom) {
  const hint = CLASS_HINTS[profession];
  if (hint) {
    const data = CLASSES[hint.class];
    return { id: data.id, name: data.name, archetype: hint.archetype ?? random.pick(data.archetypes).name, matched: true };
  }
  for (const data of Object.values(CLASSES)) {
    if (normalize(data.name) === normalize(profession)) {
      return { id: data.id, name: data.name, archetype: random.pick(data.archetypes).name, matched: true };
    }
    const archetype = data.archetypes.find((a) => normalize(a.name) === normalize(profession));
    if (archetype) return { id: data.id, name: data.name, archetype: archetype.name, matched: true };
  }
  const data = CLASSES[random.key(CLASSES)];
  return { id: data.id, name: data.name, archetype: random.pick(data.archetypes).name, matched: false };
}

// ---------------------------------------------------------------- espécie

function pickSpecies(choice, random) {
  const id = isSet(choice) && SPECIES[choice] ? choice : random.weighted(Object.keys(SPECIES), (k) => SPECIES[k].tableWeight ?? 0);
  const species = SPECIES[id];
  const subtype = species.subtypes.length ? random.weighted(species.subtypes, (s) => s.tableWeight ?? 1).name : null;
  return { id, name: species.name, subtype, wiki: species.wiki };
}

// ---------------------------------------------------------------- organização

// Afinidade de um NPC com uma organização: soma dos pesos de profissão, ramo, espécie e classe.
export function affinity(orgId, npc) {
  const a = ORGANIZATION_AFFINITY[orgId] ?? {};
  let score = 0;
  if (a.professions?.includes(npc.profession)) score += AFFINITY_WEIGHTS.profession;
  if (a.branches?.includes(npc.branch)) score += AFFINITY_WEIGHTS.branch;
  if (a.species?.includes(npc.species)) score += AFFINITY_WEIGHTS.species;
  if (a.classed && npc.classed) score += AFFINITY_WEIGHTS.classed;
  return score;
}

// Chance de ter organização: maior para quem tem afinidade forte (profissão ou espécie) com alguma.
export function organizationChance(npc) {
  const best = Math.max(...ORGANIZATIONS.map((o) => affinity(o.id, npc)));
  if (best >= Math.min(AFFINITY_WEIGHTS.profession, AFFINITY_WEIGHTS.species)) return ORGANIZATION_CHANCE.strong;
  if (best > 0) return ORGANIZATION_CHANCE.branch;
  return ORGANIZATION_CHANCE.base;
}

// choice: 'random' (pela chance), 'none', ou o id de uma organização.
// needsDevotion: quem precisa de devoção nunca cai numa organização sem devotos (Igreja do Fim).
export function pickOrganization(npc, choice = RANDOM, needsDevotion = false, random = defaultRandom) {
  if (choice === NONE) return null;
  let org = ORGANIZATIONS.find((o) => o.id === choice);
  if (!org) {
    if (!random.chance(organizationChance(npc))) return null;
    const pool = ORGANIZATIONS.filter((o) => !(o.noDevotion && needsDevotion));
    org = random.weighted(pool, (o) => 1 + affinity(o.id, npc));
  }
  const status = random.weighted(ORGANIZATION_STATUS, (s) => s.weight);
  return {
    id: org.id,
    name: org.name,
    wiki: org.wiki,
    status: status.id,
    noDevotion: Boolean(org.noDevotion),
    label: `${status.label} ${org.preposition} ${org.name}`,
    affinity: affinity(org.id, npc) > 0
  };
}

// ---------------------------------------------------------------- devoção

function pickDevotion(profession, organization, random) {
  if (organization?.noDevotion) return null;
  if (!DEVOTED_PROFESSIONS.includes(profession) && !random.chance(DEVOTION_CHANCE)) return null;
  const arconte = random.pick(ARCONTES);
  return { id: arconte.id, name: arconte.name, wiki: arconte.wiki, gender: arconte.gender };
}

// ---------------------------------------------------------------- boatos

// Um boato da nota Boatos: [sujeito] [tempo] [verbo], e é algo [descritor]; mais o Quanto é verdade.
export function rollRumor(random = defaultRandom) {
  const sujeito = random.pick(BOATOS.sujeitos);
  const forma = random.pick(sujeito.formas);
  const tempo = random.pick(BOATOS.tempo);
  const verbo = random.pick(BOATOS.verbos);
  const descritor = random.pick(BOATOS.descritores);
  // Sujeito no plural ("Os nobres") pede o verbo no plural.
  const plural = /^(os|as) /i.test(forma);
  const PLURAL = { esteve: 'estiveram', 'está': 'estão', 'logo vai estar': 'logo vão estar' };
  const base = tempo.frase.replace(/\.+$/, '').trim();
  const frase = plural ? PLURAL[base] ?? base : base;
  const roll = random.int(1, RUMOR_TRUTH.length);
  return {
    text: `Dizem que ${forma.charAt(0).toLowerCase()}${forma.slice(1)} ${frase} ${verbo}, e é algo ${descritor}.`,
    truth: RUMOR_TRUTH[roll - 1],
    truthRoll: roll
  };
}

// choice: 'random' (1d6: nenhum, um, dois ou três) ou um número de 0 a 3.
export function rollRumors(choice = RANDOM, random = defaultRandom) {
  const count = isSet(choice) && !Number.isNaN(Number(choice)) ? Number(choice) : random.pick(RUMOR_COUNT_D6);
  return Array.from({ length: count }, () => rollRumor(random));
}

// ---------------------------------------------------------------- NPC

const lowerFirst = (text) => (text ? text.charAt(0).toLowerCase() + text.slice(1) : '');

export function describeNpc(npc) {
  const who = `${npc.species.name}${npc.species.subtype ? ` ${npc.species.subtype}` : ''}`;
  let text = `${npc.profession.name} (${lowerFirst(npc.profession.phrase)}). ${who}, ${lowerFirst(npc.age)}, de família ${npc.family.toLowerCase()}.`;
  if (npc.previous) text += ` Recomeçou no ofício: antes, era ${npc.previous.name.toLowerCase()}.`;
  else if (npc.career) text += ` No ofício: ${npc.career.name.toLowerCase()}, ${lowerFirst(npc.career.phrase)}.`;
  text += npc.class
    ? ` ${npc.tier}: ${npc.class.name} ${npc.class.archetype}.`
    : ' Gente comum, sem classe de aventureiro.';
  if (npc.organization) text += ` ${npc.organization.label}.`;
  if (npc.devotion) text += ` Devoto ${{ o: 'do', a: 'da' }[npc.devotion.gender] ?? 'de'} ${npc.devotion.name}.`;
  if (npc.personality) text += ` Personalidade: ${npc.personality.name}.`;
  if (npc.descriptors?.length) text += ` ${joinList(npc.descriptors)}.`;
  if (npc.rumors?.length) text += ` Sabe ${npc.rumors.length === 1 ? 'um boato' : `${npc.rumors.length} boatos`}: ${npc.rumors.map((r) => `${r.text.replace(/\.$/, '')} (${r.truth.toLowerCase()})`).join('; ')}.`;
  return text;
}

// options: { level, naval (bool), branch, family, age, tier ('random' | 'comum' | nome), species,
//            career (bool), personality (bool), details ('none' | 'basico' | 'avancado'),
//            rumors ('random' | 0-3), organization ('random' | 'none' | id) }
// Detalhes do Aventureiro (tabelas de Características), sem o que o NPC já mostra: idade,
// personalidade e descritores. A idade e a família do NPC valem também nos detalhes.
const SHOWN_BY_NPC = ['idade', 'personalidade', 'descritores'];
function buildDetails(npc, mode, random) {
  const details = generateDetails(
    { complication: '', origin: '', devotionId: npc.devotion?.id ?? 'none', age: npc.age, family: npc.family },
    mode,
    random
  );
  if (!details) return null;
  const items = details.items.filter((i) => !SHOWN_BY_NPC.includes(i.id));
  return { mode: details.mode, items, text: detailsText(items) };
}

export function generateNpc(options = {}, random = defaultRandom) {
  const level = levelById(options.level);
  const age = isSet(options.age) && AGES.some((a) => a.name === options.age)
    ? options.age
    : random.weighted(AGES, (a) => a.weight).name;
  const chosenFamily = isSet(options.family) && BRANCHES_BY_FAMILY[options.family] ? options.family : null;

  const branch = pickBranch(options, level, chosenFamily, random);
  const family = chosenFamily ?? pickFamily(branch.id, level, random);
  // Só gente comum: rola de novo se a idade transformar a profissão numa de aventureiro (Escudeiro -> Cavaleiro).
  let fitted;
  for (let tries = 0; tries < 20; tries++) {
    fitted = fitProfessionToAge(rollProfession(branch, level, options, random).name, age, random);
    if (options.tier !== COMMON_ONLY || !alwaysClassed(fitted.name)) break;
  }
  const profession = professionByName(fitted.name);

  const career = options.career !== false ? rollCareer(age, random) : null;
  // Recomeço: sorteia o ofício de antes, em qualquer ramo.
  let previous = null;
  if (career?.name === 'Recomeço') {
    const otherBranch = random.weighted(allowedBranches(options), (b) => branchWeight(b, level));
    const other = rollProfession(otherBranch, level, { ...options, tier: RANDOM }, random);
    previous = { name: other.name, phrase: other.phrase, branch: otherBranch.id };
  }

  const tier = pickTier(profession.name, options.tier, random);
  const npcClass = tier === COMMON_TIER ? null : classFor(profession.name, random);

  const npc = {
    id: random.id(6).toUpperCase(),
    level: level.id,
    age,
    family,
    branch: { id: branch.id, name: branch.name, wiki: branch.wiki },
    profession: { name: profession.name, phrase: profession.phrase, ...(fitted.changedFrom && { changedFrom: fitted.changedFrom }) },
    career,
    previous,
    tier,
    class: npcClass,
    species: pickSpecies(options.species, random),
    personality: options.personality !== false ? random.pick(PERSONALITIES) : null,
    descriptors: options.personality !== false ? random.sample(DESCRIPTORS, 2) : []
  };
  const needsDevotion = DEVOTED_PROFESSIONS.includes(npc.profession.name);
  npc.organization = pickOrganization(
    { profession: npc.profession.name, branch: npc.branch.id, species: npc.species.id, classed: Boolean(npc.class) },
    options.organization ?? RANDOM, needsDevotion, random
  );
  npc.devotion = pickDevotion(npc.profession.name, npc.organization, random);
  npc.rumors = rollRumors(options.rumors ?? RANDOM, random);
  npc.details = buildDetails(npc, options.details, random);
  npc.title = npc.class ? `${npc.profession.name} · ${npc.tier}` : npc.profession.name;
  npc.description = describeNpc(npc);
  return npc;
}
