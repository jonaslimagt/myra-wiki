// Testes do Gerador de Aventuras. Rode na pasta do repositório com: node --test tests/

import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  armaNotavel,
  gerarBoato,
  aventuraEmTexto,
  gerarAventura,
  rolar,
  rolarDeNovo,
  TABELAS
} from '../docs/assets/geradores/aventuras/gerador.js';
import { ENREDOS, GANCHOS, PATAMARES } from '../docs/assets/geradores/dados/aventuras.js';
import { ESTRUTURAS } from '../docs/assets/geradores/dados/enredos.js';
import { createRandom } from '../docs/assets/geradores/nucleo/aleatorio.js';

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

test('dados: cada enredo tem estrutura e 8 ganchos', () => {
  for (const e of ENREDOS) {
    assert.ok(ESTRUTURAS[e.n], `estrutura do enredo ${e.n}`);
    assert.equal(GANCHOS[e.n].length, 8, `ganchos do enredo ${e.n}`);
    assert.ok(e.objetivo && e.arco, `objetivo e arco do enredo ${e.nome}`);
  }
});

test('dados: as peças das estruturas usam tabelas e papéis que existem', () => {
  const papeis = TABELAS.elenco.dados.map((p) => p.nome);
  const confere = (spec) => {
    for (const s of spec.escolha ?? [spec]) {
      assert.ok(TABELAS[s.tabela], `tabela ${s.tabela} (${s.papel})`);
      for (const p of s.papeis ?? []) assert.ok(papeis.includes(p), `papel ${p}`);
    }
  };
  for (const est of Object.values(ESTRUTURAS)) {
    for (const v of est.variantes ?? [est]) v.pecas.forEach(confere);
    if (est.porFaccao) est.porFaccao(1).forEach(confere);
  }
});

test('rolar: dados com modificador', () => {
  for (let i = 0; i < 200; i++) {
    const a = rolar('1d3+1', random);
    assert.ok(a >= 2 && a <= 4);
    const b = rolar('1d4-1', random);
    assert.ok(b >= 0 && b <= 3);
  }
  assert.equal(rolar(2, random), 2);
});

test('aventura: todo enredo gera peças completas, em todo patamar', () => {
  for (const e of ENREDOS) {
    for (const patamar of PATAMARES) {
      for (let i = 0; i < 20; i++) {
        const a = gerarAventura({ enredo: e.n, patamar }, random);
        assert.equal(a.enredo.nome, e.nome);
        assert.ok(a.pecas.length >= 3, `${e.nome}: ${a.pecas.length} peças`);
        for (const p of a.pecas) {
          assert.ok(p.nome && p.papel && p.wiki, `${e.nome}: peça incompleta`);
          assert.ok(p.exemplo, `${e.nome}/${p.nome}: sem exemplo de ${patamar}`);
          if (p.tabela === 'elenco') assert.ok(p.motivacao, `${p.nome}: sem motivação`);
        }
        assert.ok(a.boato.texto.startsWith('Dizem que '));
        assert.ok(a.recompensa.recompensa.nome);
        assert.ok(aventuraEmTexto(a).includes(`# ${e.nome}`));
      }
    }
  }
});

test('aventura: papéis fixos e regras especiais', () => {
  for (let i = 0; i < 100; i++) {
    const exploracao = gerarAventura({ enredo: 10 }, random);
    assert.ok(exploracao.pecas[0].segundo, 'Exploração junta dois locais');
    assert.equal(exploracao.pecas.find((p) => p.tabela === 'elenco').nome, 'Rival');

    const competicao = gerarAventura({ enredo: 11 }, random);
    const rivais = competicao.pecas.filter((p) => p.tabela === 'elenco');
    assert.ok(rivais.length >= 1 && rivais.length <= 4, 'Competição: 1d4 rivais');
    assert.ok(['Rival', 'Aliado'].includes(rivais[0].nome));

    const conflito = gerarAventura({ enredo: 5 }, random);
    const lideres = conflito.pecas.filter((p) => p.papel.startsWith('Líder'));
    assert.ok(lideres.length >= 2 && lideres.length <= 4, 'Conflito: 1d3+1 facções');
    assert.ok(conflito.pecas.filter((p) => p.faccao).length >= lideres.length);

    const cacada = gerarAventura({ enredo: 15 }, random);
    const temDestino = cacada.pecas.some((p) => p.papel === 'O destino do alvo');
    assert.equal(temDestino, cacada.gancho.nome === 'Deslocado');
  }
});

test('aventura: sem as camadas extras, não sorteia o que foi desligado', () => {
  const opcoes = { tracos: false, detalhes: false, faccoes: false, boato: false, recompensa: false };
  for (let i = 0; i < 100; i++) {
    const a = gerarAventura({ opcoes }, random);
    assert.equal(a.boato, null);
    assert.equal(a.recompensa, null);
    for (const p of a.pecas) {
      assert.equal(p.detalhes.length, 0);
      assert.equal(p.item, undefined);
      assert.equal(p.faccao, undefined);
    }
  }
});

test('rolar de novo: só a parte pedida muda', () => {
  const a = gerarAventura({ enredo: 1, patamar: 'Veterano' }, random);
  const b = rolarDeNovo(a, 'gancho', random);
  assert.notEqual(b.gancho.nome, a.gancho.nome);
  assert.deepEqual(b.pecas, a.pecas);
  const c = rolarDeNovo(a, 2, random);
  assert.equal(c.pecas[2].papel, a.pecas[2].papel);
  assert.deepEqual(c.pecas[0], a.pecas[0]);
  assert.equal(c.gancho.nome, a.gancho.nome);
});

test('armas notáveis seguem a sugestão de patamar', () => {
  for (let i = 0; i < 200; i++) {
    const lenda = armaNotavel('Lenda', random);
    assert.equal(lenda.detalhes.filter((d) => d.rotulo === 'Encanto').length, 2);
    const campeao = armaNotavel('Campeão', random);
    assert.equal(campeao.detalhes.filter((d) => d.rotulo === 'Encanto').length, 1);
    const iniciante = armaNotavel('Iniciante', random);
    // A Atroz e a Indecisa rendem mais de uma linha do mesmo tipo.
    const n = new Set(iniciante.detalhes.map((d) => d.rotulo).filter((r) => ['Feitura', 'Propriedade'].includes(r))).size;
    assert.equal(n, 1);
  }
});

test('boato: sujeito no plural concorda com o verbo', () => {
  for (let i = 0; i < 500; i++) {
    const b = gerarBoato(random);
    if (/^Dizem que (os|as) /.test(b.texto)) assert.match(b.texto, /(estiveram|estão|vão estar) /);
    else assert.doesNotMatch(b.texto, /(estiveram|estão|vão estar) /);
  }
});
