// Detalhes do Aventureiro: rolagens nas tabelas de Características para dar cor à ficha.
// Regra geral: o gerador vem primeiro. Os detalhes nunca repetem nem contradizem a complicação,
// a origem ou a devoção sorteadas; quando combinam, a ficha mostra a ligação.
//
// generateDetails(character, mode, random) recebe { complication, origin, devotionId, age?, family? }.
//   mode 'basico'   -> Idade, Porte, Personalidade, Objetivo
//   mode 'avancado' -> tudo acima + Rosto, Marca, Vestimenta, Origem, Eventos de Vida,
//                      Manias, Peculiaridade, Descritores, Missão e Fé
//   qualquer outro  -> null (sem detalhes)

import {
  AGES,
  BUILDS,
  CLOTHING,
  DESCRIPTOR_COMPLICATIONS,
  DESCRIPTORS,
  DETAIL_WIKI,
  FACE_DETAILS,
  FAITH_DEVOTED,
  FAITH_UNDEVOTED,
  FAMILY,
  FIXED_EVENTS_AGE,
  GAZES,
  GOALS,
  HAIR,
  HEIGHTS,
  ICONOCLAST_FAITH,
  LIFE_EVENTS,
  MANIAS,
  MARITAL,
  MARKS,
  MISSION_ACTIONS,
  MISSION_TARGETS,
  ORIGIN_RULES,
  PERSONALITIES,
  QUIRKS,
  RAISED_BY,
  SCARS,
  SIBLINGS,
  TATTOOS,
  VISIBLE_COMPLICATIONS
} from '../dados/caracteristicas.js';
import { fillPlaceholders } from '../equipamentos/gerador.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';

export const DETAIL_MODES = [
  { id: 'none', label: 'Sem detalhes' },
  { id: 'basico', label: 'Básico: idade, porte, personalidade e objetivo' },
  { id: 'avancado', label: 'Avançado: aparência, história, fé e mais' }
];

// "ser um Expurgo da Navegante" tem "Navegante"; "seguir o Código de Honra" tem "Código".
const hasAny = (complication, words = []) => words.some((w) => (complication || '').includes(w));
const weightOf = (entry) => entry.weight ?? 1;
// Sorteia na tabela, sem as entradas que repetem a complicação do personagem.
const roll = (table, random, complication) =>
  random.weighted(
    table.filter((entry) => !hasAny(complication, entry.complications)),
    weightOf
  );
// Frases com [metal] ganham o metal sorteado.
const rolledEntry = (e, random) => entry(e.phrase ? { ...e, phrase: fillPlaceholders(e.phrase, random) } : e);
const entry = (e) => ({ value: e.name, ...(e.phrase && { phrase: e.phrase }) });

// ---------------------------------------------------------------- tabelas com regra

function rollBuild(complication, random) {
  const notes = [];
  let heightNote = null;
  let height = random.weighted(HEIGHTS, weightOf).name;
  let builds = BUILDS;

  if (hasAny(complication, ['Baixinho'])) {
    height = random.pick(['Muito baixo', 'Baixo']);
    heightNote = 'Baixinho';
  }
  if (hasAny(complication, ['Franzino'])) builds = BUILDS.filter((b) => b.name === 'Esguio, quase frágil');
  if (hasAny(complication, ['Fracote'])) builds = BUILDS.filter((b) => !['Atlético', 'Musculoso, de ombros largos'].includes(b.name));
  let build = random.weighted(builds, weightOf).name;
  if (hasAny(complication, ['Vagaroso'])) {
    if (random.chance(0.5)) build = 'Barrigudo';
    else notes.push('manca de uma perna');
  }
  if (hasAny(complication, ['Anômalo'])) notes.push('corpo anômalo: descreva a diferença com o Mestre');

  return {
    list: [
      { label: 'Altura', value: height, ...(heightNote && { note: heightNote }) },
      { label: 'Compleição', value: build, ...(notes.length && { note: notes.join('; ') }) }
    ]
  };
}

function rollMark(random, skipDouble = false) {
  const table = skipDouble ? MARKS.filter((m) => !m.twice) : MARKS;
  const mark = random.pick(table);
  if (mark.twice) {
    const [a, b] = random.sample(MARKS.filter((m) => !m.twice), 2);
    return [describeMark(a, random), describeMark(b, random)];
  }
  return [describeMark(mark, random)];
}

function describeMark(mark, random) {
  if (mark.sub) {
    const sub = random.pick(mark.sub === 'scar' ? SCARS : TATTOOS);
    return { label: mark.name, value: sub.name, phrase: sub.phrase };
  }
  return entry(mark);
}

function rollMarks(complication, random) {
  const visible = VISIBLE_COMPLICATIONS.find((c) => hasAny(complication, [c]));
  if (visible) return [{ value: visible, phrase: 'A própria complicação já é a marca' }];
  return rollMark(random);
}

function rollOrigin(origin, age, random, family = null) {
  const rules = family ? { ...(ORIGIN_RULES[origin] ?? {}), family: [family] } : ORIGIN_RULES[origin] ?? {};
  const limit = (table, allowed) => (allowed ? table.filter((e) => allowed.includes(e.name)) : table);
  const marital = MARITAL[random.int(1, age.maritalDie) - 1];
  const unknown = { value: 'Não se lembra', phrase: 'Amnésico' };
  return [
    { label: 'Quem te criou', ...(rules.unknown ? unknown : entry(random.pick(limit(RAISED_BY, rules.raisedBy)))) },
    { label: 'Família', ...(rules.unknown ? unknown : entry(random.pick(limit(FAMILY, rules.family)))) },
    { label: 'Irmãos', ...(rules.unknown ? unknown : entry(random.pick(SIBLINGS))) },
    { label: 'Estado civil', ...entry(marital) }
  ];
}

function rollLifeEvents(age, complication, random) {
  const count = age.name === FIXED_EVENTS_AGE ? 1 : random.int(1, age.events);
  return random.sample(LIFE_EVENTS, count).map((event) => ({
    ...entry(event),
    ...(hasAny(complication, event.complications) && { note: 'origem da complicação' })
  }));
}

function rollDescriptors(complication, random) {
  const allowed = DESCRIPTORS.filter((d) => !hasAny(complication, DESCRIPTOR_COMPLICATIONS[d]));
  const [a, b] = random.sample(allowed, 2);
  return `${a} e ${b.toLowerCase()}`;
}

function rollFaith(devoted, complication, random) {
  if (!devoted && hasAny(complication, ['Iconoclasta'])) {
    const skeptic = FAITH_UNDEVOTED.find((f) => f.name === ICONOCLAST_FAITH);
    return { ...entry(skeptic), note: 'Iconoclasta' };
  }
  const table = devoted ? FAITH_DEVOTED : FAITH_UNDEVOTED;
  return { ...entry(random.weighted(table, weightOf)), note: devoted ? 'com devoção' : 'sem devoção' };
}

// ---------------------------------------------------------------- detalhes

const item = (id, label, data) => ({ id, label, wiki: DETAIL_WIKI[id], ...data });

export function generateDetails(character = {}, mode = null, random = defaultRandom) {
  if (mode !== 'basico' && mode !== 'avancado') return null;
  const { complication = '', origin = '', devotionId = 'none' } = character;
  const devoted = Boolean(devotionId) && devotionId !== 'none';

  // character.age e character.family (opcionais): quem já tem idade ou família (o Gerador de NPCs) mantém as suas.
  const age = AGES.find((a) => a.name === character.age) ?? random.weighted(AGES, weightOf);
  const items = [
    item('idade', 'Idade', { value: age.name }),
    item('porte', 'Porte', rollBuild(complication, random)),
    item('personalidade', 'Personalidade', entry(random.pick(PERSONALITIES))),
    item('objetivos', 'Objetivo', entry(roll(GOALS, random, complication)))
  ];

  if (mode === 'avancado') {
    const action = random.pick(MISSION_ACTIONS);
    const target = random.pick(MISSION_TARGETS);
    items.push(
      item('descritores', 'Descritores', { value: rollDescriptors(complication, random) }),
      item('rosto', 'Rosto', {
        list: [
          { label: 'Olhar', ...entry(random.pick(GAZES)) },
          { label: 'Cabelo', ...rolledEntry(random.pick(HAIR), random) },
          { label: 'Detalhe', ...rolledEntry(random.pick(FACE_DETAILS), random) }
        ]
      }),
      item('marca', 'Marca Distintiva', { list: rollMarks(complication, random) }),
      item('vestimenta', 'Vestimenta', entry(random.pick(CLOTHING))),
      item('manias', 'Mania', entry(random.pick(MANIAS))),
      item('peculiaridades', 'Peculiaridade', entry(roll(QUIRKS, random, complication))),
      item('origem', 'Família', { list: rollOrigin(origin, age, random, character.family) }),
      item('eventos', 'Eventos de Vida', { list: rollLifeEvents(age, complication, random) }),
      item('missao', 'Missão', { value: `${action} ${target}` }),
      item('fe', 'Fé', rollFaith(devoted, complication, random))
    );
  }

  return { mode, items, text: detailsText(items) };
}

// Texto corrido para copiar: "Idade: Jovem adulto. Porte: Alto, atlético. Rosto (olhar: frio; cabelo: longo)."
const lower = (text) => (text ? text.charAt(0).toLowerCase() + text.slice(1) : '');
export function detailsText(items) {
  return items
    .map((i) => {
      if (i.list) {
        const parts = i.list.map((l) => {
          const value = l.label ? `${lower(l.label)}: ${lower(l.value)}` : l.value;
          return l.note ? `${value}, ${l.note}` : value;
        });
        return `${i.label} (${parts.join('; ')}).`;
      }
      const phrase = i.phrase && i.id !== 'personalidade' ? `, ${lower(i.phrase)}` : '';
      const note = i.note ? ` (${lower(i.note)})` : '';
      return `${i.label}: ${i.value}${phrase}${note}.`;
    })
    .join(' ');
}
