// Testes do Gerador de NPCs. Rode na pasta do repositório com: node --test tests/

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { AGES, FAMILY } from '../docs/assets/geradores/dados/caracteristicas.js';
import { CLASSES } from '../docs/assets/geradores/dados/classes.js';
import { CLASS_HINTS, LEVELS } from '../docs/assets/geradores/dados/npcs.js';
import { AGE_RULES, BRANCHES, BRANCHES_BY_FAMILY, NPC_TIERS } from '../docs/assets/geradores/dados/profissoes.js';
import { createRandom } from '../docs/assets/geradores/nucleo/aleatorio.js';
import {
  COMMON_ONLY,
  alwaysClassed,
  classFor,
  fitProfessionToAge,
  generateNpc,
  professionByName
} from '../docs/assets/geradores/npcs/gerador.js';

function seeded(seed = 11) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = createRandom(seeded());
const many = (options, n = 3000) => Array.from({ length: n }, () => generateNpc(options, random));
const count = (list, fn) => list.filter(fn).length;

test('npcs: dados das tabelas fecham em 100 e não repetem profissões', () => {
  assert.equal(BRANCHES.length, 17);
  assert.equal(BRANCHES.reduce((s, b) => s + b.weight, 0), 100);
  const names = BRANCHES.flatMap((b) => b.professions.map((p) => p.name));
  assert.equal(new Set(names).size, names.length);
  for (const b of BRANCHES) assert.equal(b.professions.reduce((s, p) => s + p.weight, 0), 100, b.id);
  assert.equal(NPC_TIERS.reduce((s, t) => s + t.weight, 0), 100);
  for (const f of FAMILY) assert.equal(BRANCHES_BY_FAMILY[f.name].length, 8);
});

test('npcs: níveis do local citam ramos, famílias e profissões que existem', () => {
  const ids = new Set(BRANCHES.map((b) => b.id));
  for (const level of LEVELS) {
    for (const id of Object.keys(level.branches)) assert.ok(ids.has(id), `${level.id}: ${id}`);
    assert.equal(level.family.length, FAMILY.length, level.id);
    assert.equal(level.family.reduce((s, v) => s + v, 0), 100, level.id);
    for (const name of Object.keys(level.professions ?? {})) assert.ok(professionByName(name), `${level.id}: ${name}`);
  }
  for (const [name, hint] of Object.entries(CLASS_HINTS)) {
    assert.ok(CLASSES[hint.class], name);
    if (hint.archetype) assert.ok(CLASSES[hint.class].archetypes.some((a) => a.name === hint.archetype), name);
  }
});

test('npcs: gerais saem mais que específicos do mesmo ramo', () => {
  const list = many({ branch: 'atelie' }, 4000).map((n) => n.profession.name);
  assert.ok(count(list, (n) => n === 'Costureiro') > 5 * count(list, (n) => n === 'Luvista'));
  const oficina = many({ branch: 'oficina' }, 4000).map((n) => n.profession.name);
  assert.ok(count(oficina, (n) => n === 'Ferreiro') > 5 * count(oficina, (n) => n === 'Artesão de fivelas') || !oficina.includes('Artesão de fivelas'));
});

test('npcs: sem profissões navais, nunca sai o ramo Mar e Rio', () => {
  assert.equal(count(many({ naval: false }), (n) => n.branch.id === 'mar'), 0);
  assert.ok(count(many({ naval: true }), (n) => n.branch.id === 'mar') > 0);
});

test('npcs: profissões com idade respeitam a idade', () => {
  for (const npc of many({}, 5000)) {
    const rule = AGE_RULES[npc.profession.name];
    if (rule) assert.ok(rule.ages.includes(npc.age), `${npc.profession.name} ${npc.age}`);
  }
  const adult = AGES[2].name;
  assert.equal(fitProfessionToAge('Cavalariço', adult, random).name, 'Tratador');
  assert.equal(fitProfessionToAge('Paquete', adult, random).name, 'Mensageiro');
  assert.ok(['Pedinte', 'Ladrão', 'Catador'].includes(fitProfessionToAge('Criança de rua', adult, random).name));
  assert.equal(fitProfessionToAge('Marechal', AGES[0].name, random).name, 'Comandante');
  assert.equal(fitProfessionToAge('Mestre', AGES[1].name, random).name, 'Mestre');
});

test('npcs: patamar é raro, e quem nunca é Comum sempre tem classe', () => {
  const list = many({});
  const common = count(list, (n) => n.tier === 'Comum');
  assert.ok(common / list.length > 0.6);
  assert.ok(count(list, (n) => n.tier === 'Lenda') < count(list, (n) => n.tier === 'Iniciante'));
  for (const n of list) {
    assert.equal(Boolean(n.class), n.tier !== 'Comum');
    if (alwaysClassed(n.profession.name)) assert.notEqual(n.tier, 'Comum', n.profession.name);
  }
  for (const n of many({ tier: COMMON_ONLY }, 1500)) {
    assert.equal(n.class, null);
    assert.ok(!alwaysClassed(n.profession.name), n.profession.name);
  }
});

test('npcs: classe segue o nome da profissão quando bate', () => {
  assert.deepEqual([classFor('Mago', random).id, classFor('Mago', random).archetype], ['arcanista', 'Mago']);
  assert.equal(classFor('Paladino', random).id, 'cavaleiro');
  assert.equal(classFor('Bardo', random).id, 'bardo');
  assert.equal(classFor('Caçador de recompensas', random).archetype, 'Caçador de Recompensas');
});

test('npcs: nível do local muda os ramos', () => {
  const share = (level, id) => count(many({ level }), (n) => n.branch.id === id);
  assert.ok(share('criminoso', 'submundo') > 2 * share('comum', 'submundo'));
  assert.ok(share('aristocratico', 'corte') > 3 * share('comum', 'corte'));
  assert.ok(share('rural', 'campo') > share('comum', 'campo'));
  assert.equal(share('pobre', 'corte'), 0);
  const rural = many({ level: 'rural', branch: 'corte' }).map((n) => n.profession.name);
  const comum = many({ level: 'comum', branch: 'corte' }).map((n) => n.profession.name);
  assert.ok(count(rural, (n) => n === 'Duque') < count(comum, (n) => n === 'Duque') || !rural.includes('Duque'));
});

test('npcs: família escolhida usa a coluna de Classe Social', () => {
  for (const n of many({ family: 'Nobre' }, 1000)) assert.ok(BRANCHES_BY_FAMILY.Nobre.includes(n.branch.id));
  const nobles = many({ level: 'aristocratico' }).filter((n) => n.branch.id === 'corte');
  assert.ok(count(nobles, (n) => ['Rica', 'Nobre'].includes(n.family)) > nobles.length / 2);
});

import { ORGANIZATIONS } from '../docs/assets/geradores/dados/personagem.js';
import { ORGANIZATION_AFFINITY } from '../docs/assets/geradores/dados/npcs.js';
import { SPECIES } from '../docs/assets/geradores/dados/especies.js';
import { affinity, pickOrganization, rollRumors } from '../docs/assets/geradores/npcs/gerador.js';

test('npcs: afinidades citam organizações, profissões, ramos e espécies que existem', () => {
  const ids = new Set(BRANCHES.map((b) => b.id));
  for (const [org, a] of Object.entries(ORGANIZATION_AFFINITY)) {
    assert.ok(ORGANIZATIONS.some((o) => o.id === org), org);
    for (const p of a.professions ?? []) assert.ok(professionByName(p), `${org}: ${p}`);
    for (const b of a.branches ?? []) assert.ok(ids.has(b), `${org}: ${b}`);
    for (const s of a.species ?? []) assert.ok(SPECIES[s], `${org}: ${s}`);
  }
});

test('npcs: profissões com afinidade caem mais na organização certa', () => {
  const tally = (npc, n = 4000) => {
    const counts = {};
    for (let i = 0; i < n; i++) {
      const org = pickOrganization(npc, 'random', false, random);
      if (org) counts[org.id] = (counts[org.id] ?? 0) + 1;
    }
    return counts;
  };
  const top = (c) => Object.entries(c).sort((a, b) => b[1] - a[1])[0][0];
  assert.equal(top(tally({ profession: 'Paquete', branch: 'casa', species: 'humano' })), 'ordem-postal');
  assert.equal(top(tally({ profession: 'Mercador', branch: 'mercado', species: 'humano' })), 'guilda-do-caixeiro-viajante');
  assert.equal(top(tally({ profession: 'Cavaleiro', branch: 'exercito', species: 'humano', classed: true })), 'ordem-de-athar');
  const withAffinity = Object.values(tally({ profession: 'Paquete', branch: 'casa', species: 'humano' })).reduce((a, b) => a + b, 0);
  const without = Object.values(tally({ profession: 'Oleiro', branch: 'oficina', species: 'humano' })).reduce((a, b) => a + b, 0);
  assert.ok(withAffinity > 2 * without);
  assert.equal(pickOrganization({ profession: 'Oleiro' }, 'none', false, random), null);
  assert.equal(pickOrganization({ profession: 'Oleiro' }, 'rosa-azul', false, random).id, 'rosa-azul');
  assert.ok(affinity('ordem-postal', { profession: 'Mensageiro', branch: 'estrada' }) > affinity('ordem-postal', { profession: 'Oleiro', branch: 'estrada' }));
});

test('npcs: quem precisa de devoção nunca é da Igreja do Fim, e membro dela nunca é devoto', () => {
  for (let i = 0; i < 2000; i++) {
    const org = pickOrganization({ profession: 'Profeta', branch: 'fe' }, 'random', true, random);
    assert.notEqual(org?.id, 'igreja-do-fim');
  }
  for (const n of many({ organization: 'igreja-do-fim' }, 500)) assert.equal(n.devotion, null);
  for (const n of many({ branch: 'fe' }, 1000)) if (n.profession.name === 'Sacerdote') assert.ok(n.devotion);
});

test('npcs: boatos de 0 a 3, com quanto é verdade', () => {
  const counts = new Set(many({}, 1000).map((n) => n.rumors.length));
  assert.deepEqual([...counts].sort(), [0, 1, 2, 3]);
  assert.equal(rollRumors(2, random).length, 2);
  assert.equal(rollRumors('0', random).length, 0);
  for (const r of rollRumors(3, random)) assert.ok(r.text.startsWith('Dizem que') && r.truth);
});

test('npcs: detalhes básico e avançado usam a idade e a família do NPC', () => {
  assert.equal(generateNpc({ details: 'none' }, random).details, null);
  const basic = generateNpc({ details: 'basico' }, random);
  assert.deepEqual(basic.details.items.map((i) => i.id), ['porte', 'objetivos']);
  for (const n of many({ details: 'avancado' }, 300)) {
    const ids = n.details.items.map((i) => i.id);
    assert.ok(!ids.includes('idade') && !ids.includes('personalidade') && !ids.includes('descritores'));
    const fam = n.details.items.find((i) => i.id === 'origem').list.find((l) => l.label === 'Família');
    assert.equal(fam.value, n.family);
  }
});
