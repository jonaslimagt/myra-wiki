// Testes dos Geradores de Armas e Armaduras e de Quinquilharias. Rode com: node --test tests/

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { PROTECOES, WEAPON_GROUPS } from '../docs/assets/geradores/dados/armaduras.js';
import { WEAPON_CATEGORIES } from '../docs/assets/geradores/dados/equipamentos.js';
import {
  COMUM,
  arsenalEmTexto,
  gerarArsenal,
  gerarPeca,
  gerarQuinquilharias,
  sortearBase
} from '../docs/assets/geradores/itens/gerador.js';
import { createRandom } from '../docs/assets/geradores/nucleo/aleatorio.js';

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

test('todo grupo de armas existe nas listas do gerador', () => {
  for (const g of WEAPON_GROUPS) assert.ok(WEAPON_CATEGORIES[g.key]?.length, g.key);
});

test('escudos do Gerador de Aventureiros = tabela Escudos', () => {
  const escudos = PROTECOES.find((p) => p.key === 'escudo').itens.map((i) => i.nome);
  assert.deepEqual([...WEAPON_CATEGORIES.escudos].sort(), [...escudos].sort());
});

test('arma sai do grupo escolhido', () => {
  for (let i = 0; i < 300; i++) {
    const base = sortearBase({ tipo: 'arma', grupo: 'armas_haste' }, random);
    assert.ok(WEAPON_CATEGORIES.armas_haste.includes(base.nome));
    assert.equal(base.categoria, 'arma');
  }
});

test('proteção pela Tabela Geral cobre os quatro tipos', () => {
  const vistos = new Set();
  for (let i = 0; i < 400; i++) vistos.add(sortearBase({ tipo: 'protecao' }, random).tipo);
  assert.equal(vistos.size, 4);
});

test('patamar define o que a peça notável tem', () => {
  for (let i = 0; i < 200; i++) {
    assert.equal(gerarPeca({ nivel: COMUM }, random).detalhes.length, 0);
    const conta = (p, r) => p.detalhes.filter((d) => d.rotulo === r).length;
    const lenda = gerarPeca({ nivel: 'Lenda' }, random);
    assert.equal(conta(lenda, 'Encanto'), 2);
    const vet = gerarPeca({ nivel: 'Veterano' }, random);
    assert.equal(conta(vet, 'Feitura') + conta(vet, 'Propriedade'), 2);
    const ini = gerarPeca({ nivel: 'Iniciante' }, random);
    assert.equal(conta(ini, 'Feitura') + conta(ini, 'Propriedade'), 1);
  }
});

test('escudo usa a tabela de encanto de escudo', () => {
  for (let i = 0; i < 100; i++) {
    const p = gerarPeca({ tipo: 'escudo', nivel: 'Campeão' }, random);
    assert.equal(p.categoria, 'escudo');
  }
});

test('peças travadas ficam no arsenal', () => {
  const a = gerarArsenal({ quantidade: 4, nivel: 'Veterano' }, random);
  const b = gerarArsenal({ quantidade: 4, nivel: 'Veterano', travadas: [a.itens[0], null, a.itens[2]] }, random);
  assert.equal(b.itens[0], a.itens[0]);
  assert.equal(b.itens[2], a.itens[2]);
  assert.equal(b.itens.length, 4);
  assert.ok(arsenalEmTexto(b).length > 10);
});

test('quinquilharias: origem e propriedades em revisão', () => {
  for (let i = 0; i < 200; i++) {
    const r = gerarQuinquilharias({ quantidade: 3, origem: 'bugigangas', revisar: false }, random);
    for (const q of r.itens) {
      assert.equal(q.origem.nome, 'Bugigangas');
      assert.ok(!q.propriedade.revisar);
    }
  }
});

test('armadura pesada: o 10 (escolha ou rerrole) rola de novo', () => {
  for (let i = 0; i < 300; i++) assert.ok(sortearBase({ tipo: 'pesada' }, random).nome);
});

test('artigos das armas seguem as tabelas', async () => {
  const { withArticle } = await import('../docs/assets/geradores/nucleo/texto.js');
  const { ARMAS_FEMININAS } = await import('../docs/assets/geradores/dados/armaduras.js');
  for (const nome of [...WEAPON_CATEGORIES.armas, 'Katar']) {
    assert.equal(withArticle(nome), `${ARMAS_FEMININAS.has(nome) ? 'uma' : 'um'} ${nome}`);
  }
});
