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
  DEVOTION_CHANCE,
  DRUID_ARCONTES,
  ORIGINS
} from '../dados/personagem.js';
import { generateComplete } from '../equipamentos/gerador.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';
import { capitalize, joinList } from '../nucleo/texto.js';

export const RANDOM = 'random';
export const NONE = 'none';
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

function resolveDevotion(choice, classId, archetype, random) {
  const { required, options } = devotionRules(classId, archetype);
  if (isSet(choice) && !(required && choice === NONE)) return choice;
  if (required) return random.pick(options).id;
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

// Texto de uma opção no seletor e na ficha: o valor da tabela quando a característica tem nome
// (Cor: Turquesa), senão a forma curta (quatro olhos).
export function traitLabel(trait, option) {
  return trait.name ? option.value : option.short ?? option.value;
}

// Sorteia as características adicionais da espécie (cor, chifres, núcleo...).
// chosen[i] é o texto escolhido no seletor da característica i (ou 'random').
export function rollTraits(species, random = defaultRandom, chosen = []) {
  return (species?.traits ?? []).map((trait, i) => {
    const picked =
      trait.options.find((o) => isSet(chosen[i]) && traitLabel(trait, o) === chosen[i]) ??
      random.weighted(trait.options, (o) => o.weight ?? 1);
    return { ...(trait.name && { name: trait.name }), value: picked.value, short: picked.short ?? picked.value };
  });
}

// Frase das características na descrição completa: o texto longo da tabela
// ("Você possui quatro olhos...") ou, nas que têm nome, "Tem pele turquesa e chifres de búfalo."
export function describeTraits(traits) {
  const named = traits.filter((t) => t.name).map((t) => t.short);
  const sentences = traits.filter((t) => !t.name).map((t) => t.value);
  if (named.length) sentences.unshift(`Tem ${joinList(named)}.`);
  return sentences.join(' ');
}

// ---------------------------------------------------------------- personagem

export function generateAdventurer(choices = {}, random = defaultRandom) {
  const speciesId = isSet(choices.species) ? choices.species : random.key(SPECIES);
  const species = SPECIES[speciesId];
  const subtypeNames = species.subtypes.map((s) => s.name);
  const subtype = subtypeNames.length
    ? subtypeNames.includes(choices.subtype) ? choices.subtype : random.pick(subtypeNames)
    : null;
  const traits = rollTraits(species, random, [choices.trait0, choices.trait1]);

  const classId = isSet(choices.class) ? choices.class : random.key(CLASSES);
  const classData = CLASSES[classId];
  const archetypeNames = classData.archetypes.map((a) => a.name);
  const archetype = archetypeNames.includes(choices.archetype) ? choices.archetype : random.pick(archetypeNames);

  const origin = isSet(choices.origin) ? choices.origin : random.pick(ORIGINS);
  const complication = isSet(choices.complication) ? choices.complication : random.pick(COMPLICATIONS);
  const focus = resolveFocus(choices.primary, choices.secondary, classId, archetype, random);
  const devotionId = resolveDevotion(choices.devotion, classId, archetype, random);
  const devotionDisplay = describeDevotion(devotionId, classId);

  const gear = generateComplete(classId, archetype, random);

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
    focus,
    devotion: devotionId === NONE ? { id: NONE, name: 'Sem devoções' } : ARCONTES.find((a) => a.id === devotionId),
    devotionDisplay,
    complication,
    equipmentData: gear.equipment,
    inventoryData: gear.inventory,
    description
  };
}
