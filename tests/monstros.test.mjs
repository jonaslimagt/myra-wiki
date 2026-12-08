// Testes do Gerador de Monstros. Rode na pasta do repositório com: node --test tests/

import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';

import { CONFLICTS, EXCLUSIVE_GROUPS, GROUPS, HABITATS, INSTINCTS, MATERIALS, PATAMARES, TRAIT_WEAKNESSES, WIKI } from '../docs/assets/geradores/dados/monstros.js';
import { createRandom } from '../docs/assets/geradores/nucleo/aleatorio.js';
import {
  COUNT_EACH_GROUP,
  TABLE,
  fits,
  generateMonster,
  generateTraits,
  pickWeakness,
  traitByName
} from '../docs/assets/geradores/monstros/gerador.js';

function seeded(seed = 7) {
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
const RUNS = 500;

test('monstros: tabela com 200 linhas (1d2 + 1d100), sem repetir nomes', () => {
  assert.equal(TABLE.length, 200);
  assert.equal(new Set(TABLE.map((t) => t.name)).size, 200);
  assert.deepEqual([TABLE[0].d2, TABLE[0].d100], [1, 1]);
  assert.deepEqual([TABLE[199].d2, TABLE[199].d100], [2, 100]);
});

test('monstros: nomes citados nos dados existem na tabela', () => {
  const names = [...CONFLICTS.flat(), ...HABITATS.flatMap((h) => h.hints), ...Object.keys(TRAIT_WEAKNESSES)];
  for (const list of Object.values(TRAIT_WEAKNESSES)) for (const m of list) assert.ok(MATERIALS[m], m);
  assert.equal(INSTINCTS.length, 20);
  assert.deepEqual(names.filter((n) => !traitByName(n)), []);
  for (const g of EXCLUSIVE_GROUPS) assert.ok(GROUPS.some((x) => x.name === g), g);
  for (const h of HABITATS) for (const p of PATAMARES) assert.ok(h.examples[p]?.length, `${h.name} ${p}`);
});

test('monstros: 2 a 4 características, sem contradições', () => {
  for (let i = 0; i < RUNS; i++) {
    const traits = generateTraits({}, random);
    assert.ok(traits.length >= 2 && traits.length <= 4);
    traits.forEach((t, j) => assert.ok(fits(t, traits.filter((_, k) => k !== j)), `${traits.map((x) => x.name)}`));
  }
});

test('monstros: uma de cada grupo', () => {
  for (let i = 0; i < 50; i++) {
    const traits = generateTraits({ count: COUNT_EACH_GROUP }, random);
    assert.deepEqual(traits.map((t) => t.group), GROUPS.map((g) => g.name));
  }
});

test('monstros: características travadas ficam', () => {
  for (let i = 0; i < 100; i++) {
    const traits = generateTraits({ count: '3', locked: ['Colossal', 'Preguiçoso'] }, random);
    const names = traits.map((t) => t.name);
    assert.ok(names.includes('Colossal') && names.includes('Preguiçoso'));
    assert.equal(traits.length, 3);
    assert.ok(!traits.some((t) => t.group === 'Tamanho' && t.name !== 'Colossal'));
  }
});

test('monstros: resultado completo e descrição limpa', () => {
  for (let i = 0; i < RUNS; i++) {
    const m = generateMonster({ patamar: i % 2 ? 'random' : 'Lenda' }, random);
    assert.ok(PATAMARES.includes(m.patamar));
    assert.ok(m.habitat && m.lair && m.lair.roll >= 1 && m.lair.roll <= 10);
    assert.match(m.description, /^Um monstro [^.]+\. Onde vive: .+\. Covil: .+\. Ponto fraco: .+\.$/);
    assert.doesNotMatch(m.description, /undefined|null|\s{2}/);
  }
  const semLocal = generateMonster({ habitat: false, weakness: false }, random);
  assert.equal(semLocal.habitat, null);
  assert.match(semLocal.description, /^Um monstro [^.]+\.$/);
});

test('monstros: ponto fraco vem da característica ou dos instintos', () => {
  const t = (n) => traitByName(n);
  for (let i = 0; i < 50; i++) {
    const w = pickWeakness([t('Gélido'), t('Colossal')], random);
    assert.deepEqual([w.kind, w.name, w.source], ['material', 'Fogo', 'Gélido']);
    const f = pickWeakness([t('Feérico')], random);
    assert.ok(['Ferro frio', 'Sal'].includes(f.name));
    const b = pickWeakness([t('Colossal'), t('Preguiçoso')], random);
    assert.equal(b.kind, 'instinto');
    assert.ok(b.roll >= 1 && b.roll <= 20);
  }
});

test('monstros: links da Wiki apontam para arquivos que existem', (t) => {
  const docs = new URL('../docs/', import.meta.url);
  if (!existsSync(new URL('biblioteca/', docs))) return t.skip('docs/biblioteca ainda não foi gerado');
  const missing = Object.values(WIKI).filter((p) => !existsSync(new URL(p.split('#')[0], docs)));
  assert.deepEqual(missing, []);
});
