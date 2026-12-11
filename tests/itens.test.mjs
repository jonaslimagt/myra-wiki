// Testes dos Geradores de Armas e Armaduras e de Quinquilharias. Rode com: node --test tests/

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { PROTECOES, WEAPON_GROUPS } from '../docs/assets/geradores/dados/armaduras.js';
import { PLACEHOLDERS, WEAPON_CATEGORIES } from '../docs/assets/geradores/dados/equipamentos.js';
import * as DADOS from '../docs/assets/geradores/dados/aventuras.js';
import { armaNotavel, quinquilharia } from '../docs/assets/geradores/aventuras/gerador.js';
import {
  COMUM,
  FONTES,
  ORIGENS,
  arsenalEmTexto,
  etiquetaDaArma,
  gerarArsenal,
  gerarPeca,
  gerarQuinquilharia,
  gerarQuinquilharias,
  origemValida,
  quinquilhariaEmTexto,
  resolverLinks,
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
  const regra = { Comum: [0, 0, 0, 0], Iniciante: [1, 2, 0, 0], Veterano: [3, 4, 0, 0], Campeão: [3, 4, 1, 2], Lenda: [3, 4, 2, 3] };
  for (const [nivel, [fMin, fMax, eMin, eMax]] of Object.entries(regra)) {
    const vistos = { f: new Set(), e: new Set() };
    for (let i = 0; i < 1500; i++) {
      const p = i % 2 || nivel === COMUM ? gerarPeca({ nivel }, random) : armaNotavel(nivel, random);
      const nomes = (...r) => p.detalhes.filter((d) => r.includes(d.rotulo)).map((d) => d.nome);
      const f = nomes('Feitura', 'Material');
      const e = nomes('Encanto');
      const pr = nomes('Propriedade');
      vistos.f.add(f.length);
      vistos.e.add(e.length);
      assert.ok(nomes('Material').length <= 1 && !f.some((x) => /material raro/i.test(x)));
      for (const lista of [f, e, pr]) assert.equal(new Set(lista).size, lista.length, lista.join());
      assert.equal(pr.length, pr[0] === 'Indecisa' ? 3 : 1);
      if (f.some((x) => ['Atroz', 'Sob medida'].includes(x))) assert.ok(f.some((x) => /^(Cruel|Ajustad[ao])$/.test(x)));
    }
    assert.deepEqual([...vistos.f].sort(), [...new Set([fMin, fMax])], nivel);
    assert.deepEqual([...vistos.e].sort(), [...new Set([eMin, eMax])], nivel);
  }
});

test('resultados que não combinam não saem juntos', () => {
  const N = DADOS.NOTAVEIS;
  const tabelas = { arma: [N.feituraArma, N.encantoArma], armadura: [N.feituraArmadura, N.encantoArmadura], escudo: [N.feituraEscudo, N.encantoEscudo] };
  assert.ok(N.naoCombina.length > 40);
  for (const [peca, a, b] of N.naoCombina) {
    const nomes = [...tabelas[peca], N.material].flat().map((x) => x.nome);
    assert.ok(nomes.includes(a) && nomes.includes(b) && a !== b, `${peca}: ${a}, ${b}`);
  }
  for (let i = 0; i < 20000; i++) {
    const p = i % 2 ? gerarPeca({ nivel: 'Lenda' }, random) : gerarPeca({ tipo: 'protecao', nivel: 'Campeão' }, random);
    const nomes = p.detalhes.filter((d) => d.rotulo !== 'Propriedade').map((d) => d.nome.replace(/^de /, ''));
    for (const [peca, a, b] of N.naoCombina) if (peca === p.categoria) assert.ok(!(nomes.includes(a) && nomes.includes(b)), `${a}, ${b}`);
  }
});

test('materiais têm maiúscula, e a preposição, minúscula', () => {
  for (const x of DADOS.NOTAVEIS.material) assert.match(x.nome, /^\p{Lu}[^ ]*( de)?( \p{Lu}[^ ]*)?$/u);
  for (let i = 0; i < 3000; i++) {
    const m = gerarPeca({ nivel: 'Veterano' }, random).detalhes.find((d) => d.rotulo === 'Material');
    if (m) assert.match(m.nome, /^de \p{Lu}/u);
  }
});

test('escudo usa a tabela de encanto de escudo', () => {
  for (let i = 0; i < 100; i++) {
    const p = gerarPeca({ tipo: 'escudo', nivel: 'Campeão' }, random);
    assert.equal(p.categoria, 'escudo');
  }
});

test('etiquetas das armas são curtas e seguem as tabelas', () => {
  const esperado = {
    Pistola: 'Arma de fogo leve', Mosquete: 'Arma de fogo', Baioneta: 'Arma de fogo pesada',
    'Besta Pesada': 'Besta', Katana: 'Lâmina leve exótica', Montante: 'Lâmina pesada', Pique: 'Arma de haste pesada',
    'Arco Longo': 'Arma à distância', Chakram: 'Arma à distância leve exótica', Malho: 'Arma pesada',
    Chicote: 'Arma leve exótica', Tacape: 'Arma corpo a corpo', Rede: 'Arma exótica', Broquel: 'Escudo leve',
    'Escudo Pesado': 'Escudo', Funda: 'Arma leve'
  };
  for (const [nome, tag] of Object.entries(esperado)) assert.equal(etiquetaDaArma(nome).nome, tag, nome);
  for (const g of WEAPON_GROUPS) for (const nome of WEAPON_CATEGORIES[g.key]) {
    const { nome: tag, wiki } = etiquetaDaArma(nome);
    assert.ok(tag.length <= 30 && wiki, `${nome}: ${tag}`);
    assert.doesNotMatch(tag, /longo alcance/i);
  }
});

test('armas e armaduras usam as propriedades das Quinquilharias, e a Indecisa rola as duas', () => {
  const tabela = new Map(DADOS.PROPRIEDADES.map((p) => [p.nome, p.resumo]));
  let indecisas = 0;
  for (let i = 0; i < 6000; i++) {
    const peca = i % 2 ? gerarPeca({ nivel: 'Veterano' }, random) : armaNotavel('Veterano', random);
    const props = peca.detalhes.filter((d) => d.rotulo === 'Propriedade');
    for (const p of props) assert.equal(tabela.get(p.nome), p.resumo);
    const indecisa = props[0].nome === 'Indecisa';
    assert.equal(props.length, indecisa ? 3 : 1);
    if (!indecisa) continue;
    indecisas++;
    assert.equal(new Set(props.map((p) => p.nome)).size, 3);
  }
  assert.ok(indecisas > 10);
});

test('a feitura Telescópica só sai em armas à distância', () => {
  let vistas = 0;
  for (let i = 0; i < 12000; i++) {
    const p = i % 2 ? gerarPeca({ tipo: 'arma', nivel: 'Veterano' }, random) : armaNotavel('Veterano', random);
    if (!p.detalhes.some((d) => d.nome === 'Telescópica')) continue;
    vistas++;
    assert.match(etiquetaDaArma(p.nome || p.base).nome, /^(Arma de fogo|Arma à distância|Besta)/);
  }
  assert.ok(vistas > 5);
});

test('Delicada e Selada só saem em armaduras pesadas', () => {
  const vistas = new Set();
  for (let i = 0; i < 8000; i++) {
    const p = gerarPeca({ tipo: 'protecao', nivel: 'Veterano' }, random);
    const d = p.detalhes.find((x) => ['Delicada', 'Selada'].includes(x.nome));
    if (!d) continue;
    vistas.add(d.nome);
    assert.equal(p.tipo, 'Armadura pesada');
    assert.doesNotMatch(d.resumo, /role de novo/);
  }
  assert.equal(vistas.size, 2);
});

test('osso de dragão e chifre de monstro só em armas; escamas de dragão, só em proteções', () => {
  const vistos = new Set();
  for (let i = 0; i < 30000; i++) {
    const p = gerarPeca({ nivel: 'Veterano' }, random);
    const m = p.detalhes.find((d) => d.rotulo === 'Material');
    if (!m || !['de Osso de Dragão', 'de Chifre de Monstro', 'de Escamas de Dragão'].includes(m.nome)) continue;
    vistos.add(m.nome);
    assert.equal(p.categoria === 'arma', m.nome !== 'de Escamas de Dragão');
    assert.doesNotMatch(m.resumo, /role de novo/);
  }
  assert.equal(vistos.size, 3);
});

test('a Vorpal só sai em armas de corte de lâmina longa; a Guardiã inclui a Defensora', () => {
  const vorpais = new Set();
  let guardias = 0;
  for (let i = 0; i < 60000; i++) {
    const p = gerarPeca({ nivel: 'Lenda' }, random);
    const encantos = p.detalhes.filter((d) => d.rotulo === 'Encanto');
    const vorpal = encantos.find((d) => d.nome === 'Vorpal');
    if (vorpal) {
      vorpais.add(p.nome);
      assert.doesNotMatch(vorpal.resumo, /role de novo/);
    }
    if (encantos.some((d) => d.nome === 'Guardiã')) {
      guardias++;
      assert.ok(encantos.some((d) => d.nome === 'Defensora'));
    }
    if (encantos.some((d) => d.nome === 'Guardião')) assert.ok(encantos.some((d) => d.nome === 'Defensor'));
  }
  assert.ok(guardias > 0 && vorpais.has('Espada Longa') && vorpais.has('Foice') && vorpais.has('Machado de Guerra'));
  for (const n of ['Adaga', 'Punhal', 'Florete', 'Maça', 'Lança', 'Arco Longo', 'Pistola']) assert.ok(!vorpais.has(n), n);
});

test('a Elemental sai com o elemento já rolado, nos dois geradores', () => {
  const vistos = new Set();
  for (let i = 0; i < 40000; i++) {
    const p = i % 2 ? gerarPeca({ tipo: 'protecao', nivel: 'Lenda' }, random) : armaNotavel('Lenda', random);
    const d = p.detalhes.find((x) => x.nome === 'Elemental');
    if (!d) continue;
    vistos.add(d.resumo);
    assert.ok(DADOS.TIPOS_DE_DANO.some((e) => d.resumo === `protege de ${e}`), d.resumo);
  }
  assert.equal(vistos.size, DADOS.TIPOS_DE_DANO.length);
});

test('a feitura Guarnecida só sai em armas corpo a corpo', () => {
  let vistas = 0;
  for (let i = 0; i < 12000; i++) {
    const p = i % 2 ? gerarPeca({ tipo: 'arma', nivel: 'Veterano' }, random) : armaNotavel('Veterano', random);
    const d = p.detalhes.find((x) => x.nome === 'Guarnecida');
    if (!d) continue;
    vistas++;
    const nome = p.nome || p.base;
    assert.ok(WEAPON_CATEGORIES.armas_melee.includes(nome) && nome !== 'Baioneta', nome);
    assert.doesNotMatch(d.resumo, /role de novo/);
  }
  assert.ok(vistas > 5);
});

test('toda arma sorteada tem descrição', () => {
  for (const g of WEAPON_GROUPS) for (const nome of WEAPON_CATEGORIES[g.key]) {
    assert.ok(DADOS.ARMAS_DESCRICAO[nome], nome);
  }
  for (let i = 0; i < 500; i++) assert.ok(gerarPeca({ tipo: 'arma', grupo: 'laminas' }, random).resumo);
});

test('escudos usam a própria coluna da Feitura', () => {
  const nomes = new Set(DADOS.NOTAVEIS.feituraEscudo.map((f) => f.nome));
  for (const x of ['Balístico', 'Espinhoso']) assert.ok(nomes.has(x));
  for (let i = 0; i < 4000; i++) {
    const p = gerarPeca({ tipo: i % 2 ? 'escudo' : 'protecao', nivel: 'Veterano' }, random);
    for (const d of p.detalhes.filter((x) => x.rotulo === 'Feitura')) {
      if (p.categoria === 'escudo') assert.ok(nomes.has(d.nome), d.nome);
      else assert.ok(DADOS.NOTAVEIS.feituraArmadura.some((f) => f.nome === d.nome), d.nome);
    }
  }
});

test('Lancinante, Magnífica e Energética valem por dois encantos', () => {
  const par = { Lancinante: 'Dilacerante', Magnífica: 'Formidável', Energética: 'Formidável' };
  const vistos = new Set();
  for (let i = 0; i < 8000; i++) {
    const nivel = i % 2 ? 'Lenda' : 'Campeão';
    const nomes = gerarPeca({ tipo: 'arma', nivel }, random).detalhes.filter((d) => d.rotulo === 'Encanto').map((d) => d.nome);
    assert.ok(nomes.length <= (nivel === 'Lenda' ? 3 : 2));
    assert.equal(new Set(nomes).size, nomes.length);
    for (const n of nomes.filter((x) => par[x])) {
      vistos.add(n);
      assert.ok(nomes.includes(par[n]));
    }
  }
  assert.equal(vistos.size, 3);
});

test('peças travadas ficam no arsenal', () => {
  const a = gerarArsenal({ quantidade: 4, nivel: 'Veterano' }, random);
  const b = gerarArsenal({ quantidade: 4, nivel: 'Veterano', travadas: [a.itens[0], null, a.itens[2]] }, random);
  assert.equal(b.itens[0], a.itens[0]);
  assert.equal(b.itens[2], a.itens[2]);
  assert.equal(b.itens.length, 4);
  assert.ok(arsenalEmTexto(b).length > 10);
});

test('quinquilharias: o 1d12 soma 12 casas e respeita os pesos', () => {
  assert.equal(FONTES.reduce((n, f) => n + f.casas, 0), 12);
  const vezes = {};
  const n = 12000;
  for (let i = 0; i < n; i++) {
    const { origem } = gerarQuinquilharia({}, random);
    vezes[origem.nome] = (vezes[origem.nome] || 0) + 1;
  }
  const perto = (nome, casas) => assert.ok(Math.abs(vezes[nome] / n - casas / 12) < 0.02, `${nome}: ${vezes[nome]}`);
  perto('Bugigangas', 3);
  perto('Itens de Aventura', 2);
  for (const nome of ['Vestuário', 'Bolsas e afins', 'Componentes Mágicos', 'Suprimentos', 'Itens Alquímicos']) perto(nome, 1);
  perto('Itens Culinários', 0.5);
  perto('Bebidas Comuns', 0.5);
  for (const nome of ['Focos Arcanos', 'Instrumentos Musicais', 'Kit de Jogos']) perto(nome, 1 / 3);
});

test('quinquilharias: a origem escolhida é respeitada e valor antigo vale Todas', () => {
  for (const f of FONTES) {
    for (let i = 0; i < 50; i++) {
      const q = gerarQuinquilharia({ origem: f.key }, random);
      assert.ok(q.nome && q.propriedade.nome && q.propriedade.resumo, f.key);
      if (f.tipo === 'objeto') assert.equal(q.consumivel, false);
    }
  }
  for (const antigo of ['ambas', 'bugigangas', 'itens', undefined]) assert.equal(origemValida(antigo), 'todas');
  for (const o of ORIGENS) assert.equal(origemValida(o.key), o.key);
  assert.equal(gerarQuinquilharias({ quantidade: 3 }, random).itens.length, 3);
});

test('quinquilharias: cada item usa a propriedade certa', () => {
  const objeto = new Set(DADOS.PROPRIEDADES.map((p) => p.resumo));
  const ingerivel = new Set(DADOS.PROPRIEDADES_CONSUMIVEIS.map((p) => p.ingerivel));
  const naoIngerivel = new Set(DADOS.PROPRIEDADES_CONSUMIVEIS.map((p) => p.naoIngerivel));
  const come = /antídoto|elixir|poção|frasco de veneno$|álcool puro|^um pequeno barril de|^uma garrafa de/;
  for (let i = 0; i < 8000; i++) {
    const q = gerarQuinquilharia({ origem: 'consumivel' }, random);
    let esperado = naoIngerivel;
    if (/esferas de metal/.test(q.nome)) esperado = objeto;
    else if (/Culinários|Bebidas/.test(q.origem.nome)) esperado = ingerivel;
    else if (come.test(q.nome)) esperado = ingerivel;
    for (const p of [q.propriedade, ...(q.duas || [])]) assert.ok(esperado.has(p.resumo), `${q.nome}: ${p.nome}`);
  }
});

test('metal, bebida e elemento saem rolados', async () => {
  const vistos = { metal: new Set(), bebida: new Set(), elemento: new Set() };
  for (let i = 0; i < 20000; i++) {
    const q = gerarQuinquilharia({}, random);
    const texto = quinquilhariaEmTexto(q);
    assert.doesNotMatch(q.nome, /de bebida$|algum elemento/, q.nome);
    if (!/lima|esferas/.test(q.nome)) assert.doesNotMatch(q.nome, /de metal$/, q.nome);
    for (const l of q.links || []) assert.ok(q.nome.includes(l.texto), texto);
    const m = /^um anel de (.+)$/.exec(q.nome);
    if (m) vistos.metal.add(m[1]);
    const b = /^uma garrafa de (.+)$/.exec(q.nome);
    if (b) vistos.bebida.add(b[1]);
    const el = /^uma gema elemental de (.+)$/.exec(q.nome);
    if (el) vistos.elemento.add(el[1]);
  }
  for (const m of vistos.metal) assert.ok(DADOS.METAIS.includes(m), m);
  for (const b of vistos.bebida) assert.ok(DADOS.BEBIDAS.some((x) => x.nome === b), b);
  for (const x of vistos.elemento) assert.ok(DADOS.ELEMENTOS.includes(x), x);
  assert.ok(vistos.metal.size > 3 && vistos.bebida.size > 3 && vistos.elemento.size > 2);

  for (const c of DADOS.OBJETOS) for (const item of c.itens || []) {
    const r = resolverLinks(item, random);
    assert.doesNotMatch(r.nome, /de Metal$|^Bebi[bd]a$/);
  }
  assert.deepEqual([...PLACEHOLDERS.metal].sort(), [...DADOS.METAIS].sort());
  const comum = DADOS.NOTAVEIS.material.find((x) => x.nome === 'Metal Comum');
  for (let i = 0; i < 100; i++) assert.match(resolverLinks(comum, random).nome, /^(?!Adamante|Mitral|Oricalco|Prata)\p{Lu}\S+ Comum$/u);
  const elemental = DADOS.NOTAVEIS.encantoEscudo.find((x) => x.nome === 'Elemental');
  assert.match(resolverLinks(elemental, random).resumo, /^protege de (fogo|gelo|ácido|eletricidade|luz|trevas|essência|dano psíquico|dano trovejante)$/);
});

test('quinquilharias: Indecisa e Dupla rolam mais duas, sem repetir', () => {
  const vistas = new Set();
  for (let i = 0; i < 8000; i++) {
    const q = gerarQuinquilharia({}, random);
    const rolaDuas = /^(Indecisa|Dupla)$/.test(q.propriedade.nome);
    assert.equal(Boolean(q.duas), rolaDuas);
    if (!rolaDuas) continue;
    vistas.add(q.propriedade.nome);
    assert.equal(new Set(q.duas.map((p) => p.nome)).size, 2);
    for (const p of q.duas) assert.ok(!/^(Indecisa|Dupla)$/.test(p.nome));
  }
  assert.deepEqual([...vistas].sort(), ['Dupla', 'Indecisa']);
});

test('quinquilharia das Aventuras usa a mesma regra', () => {
  const origens = new Set();
  for (let i = 0; i < 2000; i++) {
    const q = quinquilharia(random);
    assert.ok(q.base && q.origem.wiki && q.detalhes.some((d) => d.rotulo === 'Propriedade'));
    origens.add(q.origem.nome);
  }
  assert.equal(origens.size, 12);
});

test('armadura pesada: o 10 (escolha ou rerrole) rola de novo', () => {
  for (let i = 0; i < 300; i++) assert.ok(sortearBase({ tipo: 'pesada' }, random).nome);
});

test('artigos das armas seguem as tabelas', async () => {
  const { withArticle } = await import('../docs/assets/geradores/nucleo/texto.js');
  const { ARMAS_FEMININAS } = await import('../docs/assets/geradores/dados/armaduras.js');
  for (const nome of WEAPON_CATEGORIES.armas) {
    assert.equal(withArticle(nome), `${ARMAS_FEMININAS.has(nome) ? 'uma' : 'um'} ${nome}`);
  }
});
