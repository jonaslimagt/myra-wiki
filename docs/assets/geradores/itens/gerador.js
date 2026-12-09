// Regras dos Geradores de Quinquilharias e de Armas e Armaduras.
// As tabelas vêm de dados/armaduras.js, dados/equipamentos.js e dados/aventuras.js
// (Bugigangas, Itens de Aventura, Quinquilharias e Armas e Armaduras Notáveis).

import { ARMAS_FEMININAS, PROTECOES, WEAPON_GROUPS, WIKI } from '../dados/armaduras.js';
import { BUGIGANGAS, ITENS_DE_AVENTURA, NOTAVEIS, PATAMARES, PROPRIEDADES } from '../dados/aventuras.js';
import { WEAPON_CATEGORIES } from '../dados/equipamentos.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';

export const COMUM = 'Comum';
export const NIVEIS = [COMUM, ...PATAMARES];
export const TIPOS = [
  { key: 'qualquer', nome: 'Arma ou proteção' },
  { key: 'arma', nome: 'Arma' },
  { key: 'protecao', nome: 'Proteção (1d6)' },
  ...PROTECOES.map((p) => ({ key: p.key, nome: p.nome }))
];

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);
const comArtigo = (item) => (item.artigo ? `${item.artigo} ${item.nome}` : item.nome);

// ---------------------------------------------------------------- base da peça

function sortearArma(grupoKey, random) {
  const grupo = WEAPON_GROUPS.find((g) => g.key === grupoKey) || WEAPON_GROUPS[0];
  const lista = WEAPON_CATEGORIES[grupo.key];
  const indice = random.int(0, lista.length - 1);
  const nome = lista[indice];
  return {
    categoria: 'arma',
    tipo: 'Arma',
    nome,
    artigo: ARMAS_FEMININAS.has(nome) ? 'uma' : 'um',
    tabela: { nome: grupo.nome, wiki: grupo.wiki }
  };
}

function sortearProtecao(key, random) {
  let protecao = PROTECOES.find((p) => p.key === key);
  let d6 = null;
  if (!protecao) {
    d6 = random.int(1, 6);
    protecao = PROTECOES.find((p) => d6 >= p.dado[0] && d6 <= p.dado[1]);
  }
  // Resultado acima do número de itens = "Escolha ou rerrole": rola de novo.
  let rolagem;
  do rolagem = random.int(1, protecao.lados); while (rolagem > protecao.itens.length);
  const item = protecao.itens[rolagem - 1];
  return {
    categoria: protecao.encanto,
    tipo: protecao.nome,
    nome: item.nome,
    artigo: item.artigo || '',
    resumo: item.resumo,
    revisar: Boolean(item.revisar),
    rolagem: `${d6 ? `1d6: ${d6}, ` : ''}1d${protecao.lados}: ${rolagem}`,
    tabela: { nome: tabelaDe(protecao), wiki: protecao.wiki }
  };
}

const tabelaDe = (protecao) =>
  ({ leve: 'Armaduras Leves', pesada: 'Armaduras Pesadas', escudo: 'Escudos', peca: 'Peças de Armadura' })[protecao.key];

// tipo: 'qualquer' (metade arma, metade proteção), 'arma', 'protecao' (1d6) ou a chave de uma proteção.
export function sortearBase({ tipo = 'qualquer', grupo = 'armas' } = {}, random = defaultRandom) {
  let t = tipo;
  if (t === 'qualquer') t = random.chance(0.5) ? 'arma' : 'protecao';
  return t === 'arma' ? sortearArma(grupo, random) : sortearProtecao(t, random);
}

// ---------------------------------------------------------------- o que a torna notável

// Sugestão da nota Armas e Armaduras Notáveis: Iniciante tem Feitura ou Propriedade;
// Veterano, as duas; Campeão, também um Encanto; Lenda, dois Encantos.
export function sortearNotavel(categoria, nivel, random = defaultRandom, { revisar = true } = {}) {
  const n = PATAMARES.indexOf(nivel);
  if (n < 0) return [];
  const querFeitura = n > 0 || random.chance(0.5);
  const querPropriedade = n > 0 || !querFeitura;
  const encantos = n >= 3 ? 2 : n === 2 ? 1 : 0;

  const detalhes = [];
  if (querFeitura) {
    const feitura = random.pick(categoria === 'arma' ? NOTAVEIS.feituraArma : NOTAVEIS.feituraArmadura);
    detalhes.push({ rotulo: 'Feitura', ...feitura });
    if (/material raro/i.test(feitura.nome)) detalhes.push({ rotulo: 'Material', ...random.pick(NOTAVEIS.material) });
  }
  const tabela =
    categoria === 'arma' ? NOTAVEIS.encantoArma : categoria === 'escudo' ? NOTAVEIS.encantoEscudo : NOTAVEIS.encantoArmadura;
  for (const encanto of random.sample(tabela, encantos)) detalhes.push({ rotulo: 'Encanto', ...encanto });
  if (querPropriedade) detalhes.push({ rotulo: 'Propriedade', ...sortearPropriedade(random, revisar) });
  return detalhes;
}

function sortearPropriedade(random, revisar = true) {
  const lista = revisar ? PROPRIEDADES : PROPRIEDADES.filter((p) => !p.revisar);
  return random.pick(lista.length ? lista : PROPRIEDADES);
}

const nivelDe = (nivel, random) => (nivel === 'random' ? random.pick(PATAMARES) : nivel);

export function gerarPeca(opcoes = {}, random = defaultRandom) {
  const base = sortearBase(opcoes, random);
  const nivel = nivelDe(opcoes.nivel || COMUM, random);
  return {
    ...base,
    nivel,
    detalhes: sortearNotavel(base.categoria, nivel, random, opcoes),
    wiki: WIKI.notaveis
  };
}

// travadas: peças já sorteadas que devem ficar (mesma posição).
export function gerarArsenal(opcoes = {}, random = defaultRandom) {
  const quantidade = Math.max(1, Number(opcoes.quantidade) || 1);
  const travadas = opcoes.travadas || [];
  const itens = Array.from({ length: quantidade }, (_, i) => travadas[i] || gerarPeca(opcoes, random));
  return { id: random.id(), itens };
}

export function pecaEmTexto(peca) {
  const linhas = [`${capitalizar(comArtigo(peca))} (${peca.tipo.toLowerCase()}${peca.nivel !== COMUM ? `, ${peca.nivel}` : ''})`];
  if (peca.resumo) linhas[0] += `: ${peca.resumo}`;
  for (const d of peca.detalhes) linhas.push(`- ${d.rotulo}: ${d.nome}${d.resumo ? `: ${d.resumo}` : ''}`);
  return linhas.join('\n');
}

export const arsenalEmTexto = (arsenal) => arsenal.itens.map(pecaEmTexto).join('\n\n');

// ---------------------------------------------------------------- quinquilharias

export const ORIGENS = [
  { key: 'ambas', nome: 'Bugigangas ou Itens de Aventura (1d2)' },
  { key: 'bugigangas', nome: 'Só Bugigangas' },
  { key: 'itens', nome: 'Só Itens de Aventura' }
];

// Nota Quinquilharias: 1d2 para o objeto (1 Bugigangas, 2 Itens de Aventura) e 1d100 para a propriedade.
export function gerarQuinquilharia({ origem = 'ambas', revisar = true } = {}, random = defaultRandom) {
  const deBugigangas = origem === 'bugigangas' || (origem !== 'itens' && random.chance(0.5));
  const objeto = random.pick(deBugigangas ? BUGIGANGAS : ITENS_DE_AVENTURA);
  return {
    nome: objeto.nome,
    links: objeto.links,
    origem: deBugigangas
      ? { nome: 'Bugigangas', wiki: WIKI.bugigangas }
      : { nome: 'Itens de Aventura', wiki: WIKI.itensDeAventura },
    propriedade: sortearPropriedade(random, revisar)
  };
}

export function gerarQuinquilharias(opcoes = {}, random = defaultRandom) {
  const quantidade = Math.max(1, Number(opcoes.quantidade) || 1);
  const travadas = opcoes.travadas || [];
  const itens = Array.from({ length: quantidade }, (_, i) => travadas[i] || gerarQuinquilharia(opcoes, random));
  return { id: random.id(), itens };
}

export const quinquilhariaEmTexto = (q) => `${capitalizar(q.nome)}. ${q.propriedade.nome}: ${q.propriedade.resumo}.`;
export const quinquilhariasEmTexto = (lista) => lista.itens.map(quinquilhariaEmTexto).join('\n');
