// Regras do Gerador de Monstros: características, onde vive e covil.
// Não mexe na página; a tela fica em monstros/interface.js. Os dados ficam em dados/monstros.js.

import {
  CONFLICTS,
  EXCLUSIVE_GROUPS,
  GROUPS,
  HABITATS,
  INSTINCTS,
  LAIR_TRAITS,
  MATERIALS,
  PATAMARES,
  THREAT_EXAMPLES,
  TRAIT_WEAKNESSES
} from '../dados/monstros.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';
import { capitalize, joinList } from '../nucleo/texto.js';

// Quantidade: 'tabela' = 2 a 4, como diz a nota; 'grupos' = uma de cada grupo; ou um número.
export const COUNT_TABLE = 'tabela';
export const COUNT_EACH_GROUP = 'grupos';

// A tabela inteira, na ordem da nota, com os dados de cada linha (1d2 + 1d100).
export const TABLE = GROUPS.flatMap((group) => group.traits.map((name) => ({ name, group: group.name }))).map(
  (trait, index) => ({ ...trait, index, d2: Math.floor(index / 100) + 1, d100: (index % 100) + 1 })
);
const BY_NAME = new Map(TABLE.map((trait) => [trait.name, trait]));

export const traitByName = (name) => BY_NAME.get(name) ?? null;

const conflictsWith = (a, b) =>
  CONFLICTS.some(([x, y]) => (x === a.name && y === b.name) || (x === b.name && y === a.name));

// Uma característica pode entrar na lista? Nunca repete; com avoid, respeita grupos exclusivos e pares.
export function fits(trait, chosen, avoid = true) {
  return chosen.every((other) => {
    if (other.name === trait.name) return false;
    if (!avoid) return true;
    if (other.group === trait.group && EXCLUSIVE_GROUPS.includes(trait.group)) return false;
    return !conflictsWith(trait, other);
  });
}

// Rola 1d2 + 1d100 até achar uma característica que caiba (desiste depois de muitas tentativas).
function rollTrait(chosen, avoid, random, pool = TABLE) {
  for (let i = 0; i < 400; i++) {
    const trait = random.pick(pool);
    if (fits(trait, chosen, avoid)) return trait;
  }
  return null;
}

const byTableOrder = (a, b) => a.index - b.index;

// locked: nomes de características travadas, que ficam no resultado.
export function generateTraits({ count = COUNT_TABLE, avoid = true, locked = [] } = {}, random = defaultRandom) {
  const chosen = locked.map(traitByName).filter(Boolean);

  if (count === COUNT_EACH_GROUP) {
    for (const group of GROUPS) {
      if (chosen.some((t) => t.group === group.name)) continue;
      const pool = TABLE.filter((t) => t.group === group.name);
      const trait = rollTrait(chosen, avoid, random, pool);
      if (trait) chosen.push(trait);
    }
    return chosen.sort(byTableOrder);
  }

  const total = count === COUNT_TABLE ? random.int(2, 4) : Number(count);
  while (chosen.length < total) {
    const trait = rollTrait(chosen, avoid, random);
    if (!trait) break;
    chosen.push(trait);
  }
  return chosen.sort(byTableOrder);
}

// Onde vive: um dos locais naturais (ou Ruínas, ou Planar). Com match, as características puxam o local.
export function pickHabitat(traits, patamar, { match = true } = {}, random = defaultRandom) {
  const names = traits.map((t) => t.name);
  const weightOf = (habitat) => (match ? 1 + 4 * habitat.hints.filter((h) => names.includes(h)).length : 1);
  const habitat = random.weighted(HABITATS, weightOf);
  return {
    name: habitat.name,
    anchor: habitat.anchor,
    example: random.pick(habitat.examples[patamar]),
    matched: names.filter((n) => habitat.hints.includes(n))
  };
}

export function rollLair(random = defaultRandom) {
  const roll = random.int(1, LAIR_TRAITS.length);
  const [name, text] = LAIR_TRAITS[roll - 1];
  return { roll, name, text };
}

// Ponto fraco: um material ou elemento ligado a uma das características; se nenhuma tiver,
// um instinto de fera (1d20). O primeiro material de cada característica pesa o dobro.
export function pickWeakness(traits, random = defaultRandom) {
  const options = traits.flatMap((trait) =>
    (TRAIT_WEAKNESSES[trait.name] ?? []).map((name, i) => ({ name, source: trait.name, weight: i === 0 ? 2 : 1 }))
  );
  if (options.length) {
    const { name, source } = random.weighted(options, (o) => o.weight);
    return { kind: 'material', name, text: MATERIALS[name], source };
  }
  const roll = random.int(1, INSTINCTS.length);
  const [name, text] = INSTINCTS[roll - 1];
  return { kind: 'instinto', name, text, roll };
}

// "Colossal, cristalino e preguiçoso"
export const traitTitle = (traits) => capitalize(joinList(traits.map((t) => t.name.toLowerCase())));

export function describe(monster) {
  const lower = monster.traits.map((t) => t.name.toLowerCase());
  let text = lower.length ? `Um monstro ${joinList(lower)}.` : 'Um monstro.';
  if (monster.habitat) text += ` Onde vive: ${monster.habitat.name} (${monster.habitat.example}).`;
  if (monster.lair) text += ` Covil: ${monster.lair.name.toLowerCase()}, ${monster.lair.text.charAt(0).toLowerCase()}${monster.lair.text.slice(1)}.`;
  const weak = monster.weakness;
  if (weak) {
    const why = weak.source ? ` (por ser ${weak.source.toLowerCase()})` : '';
    text += ` Ponto fraco: ${weak.name.toLowerCase()}${why}. ${weak.text}.`;
  }
  return text;
}

// options: { count, avoid, locked, patamar ('random' ou um patamar), habitat, match, weakness (bool) }
export function generateMonster(options = {}, random = defaultRandom) {
  const patamar = PATAMARES.includes(options.patamar) ? options.patamar : random.pick(PATAMARES);
  const traits = generateTraits(options, random);
  const withHabitat = options.habitat !== false;

  const monster = {
    id: random.id(6).toUpperCase(),
    patamar,
    traits: traits.map(({ name, group, d2, d100 }) => ({ name, group, d2, d100 })),
    title: traitTitle(traits),
    threatExamples: THREAT_EXAMPLES[patamar],
    habitat: withHabitat ? pickHabitat(traits, patamar, { match: options.match !== false }, random) : null,
    lair: withHabitat ? rollLair(random) : null,
    weakness: options.weakness !== false ? pickWeakness(traits, random) : null
  };
  monster.description = describe(monster);
  return monster;
}
