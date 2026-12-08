// Regras do Gerador de Aventureiros. Não mexe na página; a tela fica em aventureiros/interface.js.
//
// generateAdventurer(choices) recebe o que está escolhido em cada campo.
// Qualquer campo em 'random' (ou vazio) é sorteado.

import { CLASSES } from '../dados/classes.js';
import { SPECIES } from '../dados/especies.js';
import {
  ARCONTES,
  ATTRIBUTES,
  COMPLICATIONS,
  CRAFTS,
  DEVOTION_CHANCE,
  DRUID_ARCONTES,
  GUILD_ORIGIN,
  ORGANIZATION_CHANCE,
  ORGANIZATION_ORIGIN,
  ORGANIZATION_STATUS,
  ORGANIZATIONS,
  ORIGINS,
  SKILLS
} from '../dados/personagem.js';
import { generateComplete } from '../equipamentos/gerador.js';
import { generateDetails } from './detalhes.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';
import { capitalize, joinList } from '../nucleo/texto.js';

export const RANDOM = 'random';
export const NONE = 'none';
// Modo de sorteio das espécies: 'tabela' segue a Tabela Geral de Ancestralidades; qualquer outro valor, todas iguais.
export const SPECIES_TABLE = 'tabela';
const isSet = (value) => value && value !== RANDOM;

// ---------------------------------------------------------------- devoção

// Clérigos, druidas e cavaleiros Paladino/Carrasco precisam de devoção.
// Druidas só podem seguir os arcontes de DRUID_ARCONTES.
export function devotionRules(classId, archetype) {
  const isDruid = classId === 'druida';
  const required =
    classId === 'clérigo' || isDruid || (classId === 'cavaleiro' && ['Paladino', 'Carrasco'].includes(archetype));
  const options = isDruid ? ARCONTES.filter((a) => DRUID_ARCONTES.includes(a.id)) : ARCONTES;
  return { required, options };
}

export function arconteLabel(arconte, classId) {
  return classId === 'druida' && arconte.id === 'panteao' ? 'Natureza' : arconte.name;
}

export function describeDevotion(devotionId, classId) {
  if (!devotionId || devotionId === NONE) return 'Sem devoções';
  const arconte = ARCONTES.find((a) => a.id === devotionId);
  if (!arconte) return 'Devoção desconhecida';
  if (classId === 'druida' && arconte.id === 'panteao') return 'devoto da Natureza';
  const preposition = { o: 'do', a: 'da', e: 'de' }[arconte.gender] || 'de';
  return `devoto ${preposition} ${arconte.name}`;
}

// Iconoclastas não confiam nos arcontes: no sorteio, só têm devoção se a classe exigir.
function resolveDevotion(choice, classId, archetype, random, forbidden = false, iconoclast = false) {
  const { required, options } = devotionRules(classId, archetype);
  if (forbidden) return NONE;
  if (isSet(choice) && !(required && choice === NONE)) return choice;
  if (required) return random.pick(options).id;
  if (iconoclast) return NONE;
  return random.chance(DEVOTION_CHANCE) ? random.pick(ARCONTES).id : NONE;
}

// ---------------------------------------------------------------- atributos

export function preferredAttributes(classId, archetype) {
  return CLASSES[classId]?.archetypes.find((a) => a.name === archetype)?.attributes ?? [];
}

// Foco: atributo primário e, com 50% de chance, um secundário diferente.
// Os atributos preferidos do arquétipo têm peso 3.
function resolveFocus(primaryChoice, secondaryChoice, classId, archetype, random) {
  const all = Object.keys(ATTRIBUTES);
  const preferred = preferredAttributes(classId, archetype);

  const primary = isSet(primaryChoice) ? primaryChoice : random.pick(preferred.length ? preferred : all);

  let secondary = secondaryChoice;
  if (!isSet(secondaryChoice)) {
    const others = all.filter((attr) => attr !== primary);
    secondary = random.chance(0.5)
      ? random.weighted(others, (attr) => (preferred.includes(attr) ? 3 : 1))
      : NONE;
  }

  return [primary, secondary].filter((attr, i, list) => attr && attr !== NONE && list.indexOf(attr) === i);
}

export function describeFocus(focus) {
  const names = focus.map((attr) => ATTRIBUTES[attr]?.name ?? attr);
  if (!names.length) return '';
  return names.length === 1 ? `focado no atributo de ${names[0]}` : `focado nos atributos de ${joinList(names)}`;
}

export function focusAbbrev(focus) {
  return (Array.isArray(focus) ? focus : [focus])
    .filter(Boolean)
    .map((attr) => ATTRIBUTES[attr]?.abbrev ?? attr.slice(0, 3).toUpperCase())
    .join(' + ');
}

// ---------------------------------------------------------------- características adicionais

// Texto de uma opção no seletor: a forma curta (Turquesa, De búfalo, quatro olhos).
export function traitLabel(trait, option) {
  return option.short ?? option.value;
}

// Sorteia as características adicionais da espécie (cor, chifres, núcleo...).
// chosen[i] é o texto escolhido no seletor da característica i (ou 'random').
export function rollTraits(species, random = defaultRandom, chosen = []) {
  return (species?.traits ?? []).map((trait, i) => {
    const picked =
      trait.options.find((o) => isSet(chosen[i]) && traitLabel(trait, o) === chosen[i]) ??
      random.weighted(trait.options, (o) => o.weight ?? 1);
    const value = withDetail(picked, random);
    return {
      ...(trait.name && { name: trait.name }),
      value,
      base: picked.value,
      short: picked.short ?? picked.value,
      ...(picked.phrase && { phrase: picked.phrase }),
      ...(trait.sentence && { sentence: trait.sentence.replace('{}', value) })
    };
  });
}

// Perícia sorteada como a do Humano: Ofício vale o dobro e traz o ofício ("Ofício: Alquimista").
function rollSkill(random) {
  const skill = random.weighted(SKILLS, (s) => (s === 'Ofício' ? 2 : 1));
  return skill === 'Ofício' ? `Ofício: ${random.pick(CRAFTS)}` : skill;
}

// Completa opções com detalhe: "Ofício (Alquimista)", "Tradição Mercante (Ofício: Pintor)", "Adaptabilidade (Furtividade)".
function withDetail(option, random) {
  if (option.detail === 'oficio') {
    const craft = random.pick(CRAFTS);
    return option.value === 'Ofício' ? `Ofício (${craft})` : `${option.value} (Ofício: ${craft})`;
  }
  if (option.detail === 'pericia') return `${option.value} (${rollSkill(random)})`;
  return option.value;
}

// Frase das características na descrição completa: o texto longo da tabela
// ("Você possui quatro olhos...") ou, nas que têm nome, "Tem pele turquesa e chifres de búfalo."
export function describeTraits(traits) {
  const named = traits.filter((t) => t.name && !t.sentence).map((t) => t.phrase ?? t.short);
  const sentences = traits.filter((t) => !t.name || t.sentence).map((t) => t.sentence ?? t.value);
  if (named.length) sentences.unshift(`Tem ${joinList(named)}.`);
  return sentences.join(' ');
}

// ---------------------------------------------------------------- espécie

// Em modo 'tabela', espécies e subtipos seguem os pesos da Tabela Geral de Ancestralidades.
function pickSpecies(choice, mode, random) {
  if (isSet(choice) && SPECIES[choice]) return choice;
  if (mode !== SPECIES_TABLE) return random.key(SPECIES);
  return random.weighted(Object.keys(SPECIES), (id) => SPECIES[id].tableWeight ?? 0);
}

function pickSubtype(species, choice, mode, random) {
  if (!species.subtypes.length) return null;
  if (species.subtypes.some((s) => s.name === choice)) return choice;
  const weightOf = mode === SPECIES_TABLE ? (s) => s.tableWeight ?? 1 : () => 1;
  return random.weighted(species.subtypes, weightOf).name;
}

// ---------------------------------------------------------------- origem

// Origem sorteada ou escolhida. Com as organizações ligadas, Membro de Guilda vira
// Membro de Organização em metade dos sorteios.
function resolveOrigin(choices, random) {
  const useOrganizations = Boolean(choices.useOrganizations);
  if (isSet(choices.origin) && (choices.origin !== ORGANIZATION_ORIGIN || useOrganizations)) return choices.origin;
  const origin = random.pick(ORIGINS);
  return useOrganizations && origin === GUILD_ORIGIN && random.chance(ORGANIZATION_CHANCE) ? ORGANIZATION_ORIGIN : origin;
}

// Organização de quem é Membro de Organização. Quem precisa de devoção (pela classe ou por escolha)
// nunca cai numa organização sem devotos, como a Igreja do Fim.
function resolveOrganization(choices, devotionRequired, random, warnings) {
  const devotionChosen = isSet(choices.devotion) && choices.devotion !== NONE;
  let organization = ORGANIZATIONS.find((o) => o.id === choices.organization);
  if (organization?.noDevotion && devotionRequired) {
    warnings.push(`A ${organization.name} não aceita devotos, e essa classe precisa de devoção. Outra organização foi sorteada.`);
    organization = null;
  } else if (organization?.noDevotion && devotionChosen) {
    warnings.push(`Membros da ${organization.name} não podem ser devotos: a devoção foi removida.`);
  }
  if (!organization) {
    const pool = ORGANIZATIONS.filter((o) => !(o.noDevotion && (devotionRequired || devotionChosen)));
    organization = random.pick(pool);
  }
  const status =
    ORGANIZATION_STATUS.find((s) => s.id === choices.organizationStatus) ??
    random.weighted(ORGANIZATION_STATUS, (s) => s.weight);
  return { id: organization.id, name: organization.name, wiki: organization.wiki, status: status.id,
    noDevotion: Boolean(organization.noDevotion),
    label: `${status.label} ${organization.preposition} ${organization.name}` };
}

// ---------------------------------------------------------------- personagem

export function generateAdventurer(choices = {}, random = defaultRandom) {
  const warnings = [];
  const speciesId = pickSpecies(choices.species, choices.speciesMode, random);
  const species = SPECIES[speciesId];
  const subtype = pickSubtype(species, choices.subtype, choices.speciesMode, random);
  const traits = rollTraits(species, random, [choices.trait0, choices.trait1, choices.trait2]);

  const classId = isSet(choices.class) ? choices.class : random.key(CLASSES);
  const classData = CLASSES[classId];
  const archetypeNames = classData.archetypes.map((a) => a.name);
  const archetype = archetypeNames.includes(choices.archetype) ? choices.archetype : random.pick(archetypeNames);

  const originBase = resolveOrigin(choices, random);
  const organization =
    originBase === ORGANIZATION_ORIGIN
      ? resolveOrganization(choices, devotionRules(classId, archetype).required, random, warnings)
      : null;
  const origin = organization ? organization.label : originBase;
  const complication = isSet(choices.complication) ? choices.complication : random.pick(COMPLICATIONS);
  const focus = resolveFocus(choices.primary, choices.secondary, classId, archetype, random);
  const devotionId = resolveDevotion(choices.devotion, classId, archetype, random, organization?.noDevotion,
    complication.includes('Iconoclasta'));
  const devotionDisplay = describeDevotion(devotionId, classId);

  const gear = generateComplete(classId, archetype, random);
  // Detalhes do Aventureiro (tabelas de Características): só com choices.details 'basico' ou 'avancado'.
  const details = generateDetails({ complication, origin: originBase, devotionId }, choices.details, random);

  const description =
    [
      `${species.article} ${species.name}${subtype ? ` ${subtype}` : ''}`,
      `${classData.name} ${archetype}`,
      `origem ${origin}`,
      devotionId === NONE ? 'sem devoções' : devotionDisplay,
      describeFocus(focus)
    ]
      .filter(Boolean)
      .join(', ') +
    `. Tem como complicação ${complication}. ` +
    (traits.length ? `${describeTraits(traits)} ` : '') +
    `${capitalize(gear.equipment.description)}. ${gear.inventory.description}`;

  // O formato do objeto é o mesmo das versões antigas, para o histórico salvo continuar abrindo.
  return {
    id: random.id(),
    timestamp: new Date().toISOString(),
    race: { id: speciesId, name: species.name, subtype },
    traits,
    class: { id: classId, name: classData.name, archetype },
    origin,
    ...(organization && {
      originBase,
      organization: { id: organization.id, name: organization.name, status: organization.status }
    }),
    focus,
    devotion: devotionId === NONE ? { id: NONE, name: 'Sem devoções' } : ARCONTES.find((a) => a.id === devotionId),
    devotionDisplay,
    complication,
    equipmentData: gear.equipment,
    inventoryData: gear.inventory,
    description,
    ...(details && { details }),
    ...(warnings.length && { warnings })
  };
}
