// Regras dos Geradores de Quinquilharias e de Armas e Armaduras.
// As tabelas vêm de dados/armaduras.js, dados/equipamentos.js e dados/aventuras.js
// (as tabelas de Itens do vault).

import { ARMAS_FEMININAS, PROTECOES, WEAPON_GROUPS, WIKI } from '../dados/armaduras.js';
import {
  ALQUIMICOS,
  ARMAS_DESCRICAO,
  BEBIDAS,
  BOLSAS,
  BUGIGANGAS,
  COMPONENTES,
  CULINARIOS,
  ELEMENTOS,
  ITENS_DE_AVENTURA,
  METAIS,
  NOTAVEIS,
  PATAMARES,
  PROPRIEDADES,
  PROPRIEDADES_CONSUMIVEIS,
  SUPRIMENTOS,
  TIPOS_DE_DANO,
  VESTUARIO
} from '../dados/aventuras.js';
import { INVENTORY_GROUPS, WEAPON_CATEGORIES } from '../dados/equipamentos.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';
import { withArticle } from '../nucleo/texto.js';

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

// ---------------------------------------------------------------- metal, bebida e elemento

const TABELAS_DE_LINK = {
  'biblioteca/tabelas/metais-aleatorios.md': METAIS,
  'biblioteca/tabelas/elementos.md': ELEMENTOS,
  'biblioteca/tabelas/tipos-de-dano.md': TIPOS_DE_DANO,
  [WIKI.bebidas]: BEBIDAS.map((b) => b.nome)
};

// Se o item aponta para Metais Aleatórios, Bebidas Comuns, Elementos ou Tipos de Dano, rola o resultado:
// "um anel de metal" -> "um anel de cobre". O link continua, agora no resultado.
// Um "um" antes some: "protege de um elemento" -> "protege de fogo".
export function resolverLinks(item, random = defaultRandom) {
  let { nome, resumo } = item;
  let mudou = false;
  const links = (item.links || []).map((l) => {
    let lista = TABELAS_DE_LINK[l.wiki];
    if (!lista) return l;
    // O "Metal Comum" não pode ser um dos materiais raros (adamante, mitral...).
    if (/^metal comum$/i.test(nome)) lista = lista.filter((m) => !NOTAVEIS.material.some((x) => x.nome.toLowerCase() === m));
    const sorteado = random.pick(lista);
    const texto = /^\p{Lu}/u.test(l.texto) ? capitalizar(sorteado) : sorteado;
    const trecho = new RegExp(`(?<![\\p{L}])(?:um )?${l.texto}(?![\\p{L}])`, 'u');
    mudou = true;
    if (trecho.test(nome)) nome = nome.replace(trecho, texto);
    else if (resumo) resumo = resumo.replace(trecho, texto);
    return { ...l, texto };
  });
  if (!mudou) return item;
  return { ...item, nome, ...(resumo ? { resumo } : {}), links };
}

// ---------------------------------------------------------------- base da peça

// Etiqueta curta de uma arma, tirada das tabelas em que ela aparece: "Lâmina leve exótica".
// Para não alongar, ficam de fora: longo alcance (vale "à distância"), pistola (vale "de fogo"),
// monge, "à distância" nas lâminas e armas de arremesso e o "corpo a corpo" que já tem adjetivo.
const ESPECIES = [
  ['armas_fogo', 'Arma de fogo'],
  ['bestas', 'Besta'],
  ['armas_haste', 'Arma de haste'],
  ['escudos', 'Escudo'],
  ['laminas', 'Lâmina'],
  ['armas_melee', 'Arma corpo a corpo'],
  ['armas_distancia', 'Arma à distância'],
  ['armas_long_range', 'Arma à distância']
];

export function etiquetaDaArma(nome) {
  const em = (key) => WEAPON_CATEGORIES[key].includes(nome);
  const [especieKey, especie] = ESPECIES.find(([key]) => em(key)) || ['armas', 'Arma'];
  const adjetivos = [];
  // Quem está nas duas tabelas (Lança, Clava) ou já diz o peso no nome (Besta Pesada) fica sem peso.
  const temPeso = em('armas_leve') !== em('armas_pesadas') && !/\b(Leve|Pesad[ao])\b/.test(nome);
  if (temPeso) adjetivos.push(['armas_leve', 'leve'], ['armas_pesadas', 'pesada']);
  adjetivos.push(['armas_exoticas', 'exótica']);
  const ditos = adjetivos
    .filter(([key]) => em(key))
    .map(([key, texto]) => ({ key, texto: especieKey === 'escudos' ? texto.replace(/a$/, 'o') : texto }));

  const simples = especieKey === 'armas_melee' && ditos.length > 0;
  const key = (simples || especieKey === 'armas') && ditos.length ? ditos[0].key : especieKey;
  const grupo = WEAPON_GROUPS.find((g) => g.key === key);
  return {
    nome: [simples ? 'Arma' : especie, ...ditos.map((d) => d.texto)].join(' '),
    wiki: grupo ? grupo.wiki : PROTECOES.find((p) => p.key === 'escudo').wiki
  };
}

function sortearArma(grupoKey, random) {
  const grupo = WEAPON_GROUPS.find((g) => g.key === grupoKey) || WEAPON_GROUPS[0];
  const lista = WEAPON_CATEGORIES[grupo.key];
  const indice = random.int(0, lista.length - 1);
  const nome = lista[indice];
  const etiqueta = etiquetaDaArma(nome);
  return {
    categoria: 'arma',
    tipo: etiqueta.nome,
    etiqueta,
    nome,
    artigo: ARMAS_FEMININAS.has(nome) ? 'uma' : 'um',
    resumo: ARMAS_DESCRICAO[nome],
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
    etiqueta: { nome: protecao.nome, wiki: protecao.wiki },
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

// O que cada patamar dá, como na nota Armas e Armaduras Notáveis: toda peça tem uma Propriedade;
// aqui, quantas Feituras (melhorias) e quantos Encantos, de [mínimo, máximo].
const POR_PATAMAR = {
  [COMUM]: { feituras: [0, 0], encantos: [0, 0] },
  Iniciante: { feituras: [1, 2], encantos: [0, 0] },
  Veterano: { feituras: [3, 4], encantos: [0, 0] },
  'Campeão': { feituras: [3, 4], encantos: [1, 2] },
  Lenda: { feituras: [3, 4], encantos: [2, 3] }
};
// Feituras que só saem em certas peças; nas outras, rola de novo.
const DE_DISTANCIA = /^(Arma de fogo|Arma à distância|Besta)/;
const SO_EM = { Telescópica: DE_DISTANCIA, Delicada: /^Armadura pesada/, Selada: /^Armadura pesada/ };
// A Guarnecida só sai em armas corpo a corpo; a Baioneta está nas duas tabelas, mas é de fogo.
const corpoACorpo = (tipo, nome) => WEAPON_CATEGORIES.armas_melee.includes(nome) && !DE_DISTANCIA.test(tipo);
// Materiais que só saem em armas, ou só em armaduras e escudos.
const MATERIAL_DE_ARMA = { 'Osso de Dragão': true, 'Chifre de Monstro': true, 'Escamas de Dragão': false };
// "(só em armas à distância...)" é instrução de rolagem: não vai para a peça.
const semInstrucao = ({ resumo, ...item }) => ({ ...item, ...(resumo && { resumo: resumo.replace(/ \(só em .+\)$/, '') }) });
// Feituras que valem por duas rolagens: a peça leva também a outra.
const INCLUI = { Atroz: 'Cruel', 'Sob medida': 'Ajustad[ao]' };
// Encantos que valem por dois: a peça leva também o outro.
const ENCANTO_INCLUI = { Lancinante: 'Dilacerante', Magnífica: 'Formidável', Energética: 'Formidável', Guardiã: 'Defensora', Guardião: 'Defensor' };
// A Vorpal só sai em armas de corte de lâmina longa: espadas, foices, machados...
const LAMINA_LONGA = /^(Alabarda|Cimitarra|Espada|Foice|Gadanho|Gládio|Katana|Kopesh|Machado|Montante|Sabre|Wakizashi)\b/;

// Pares que se contradizem ("O que não combina", na nota): não saem na mesma peça.
function combinam(categoria, a, b) {
  return !NOTAVEIS.naoCombina.some(([peca, x, y]) => peca === categoria && ((x === a && y === b) || (x === b && y === a)));
}

// Sorteia `total` itens diferentes da tabela, que combinem entre si e com os `antes` (nomes). Os que valem por dois trazem o incluído junto, e só
// saem se os dois couberem e o incluído ainda não tiver saído.
function sortearSemRepetir(tabela, total, inclui, categoria, antes, random) {
  const sorteados = [];
  const par = (item) => inclui[item.nome] && tabela.find((x) => new RegExp(`^${inclui[item.nome]}$`).test(x.nome));
  const cabe = (x) => [...antes, ...sorteados.map((s) => s.nome)].every((n) => combinam(categoria, n, x.nome));
  while (sorteados.length < total) {
    const item = random.pick(
      tabela.filter((x) => !sorteados.includes(x) && cabe(x) && (!par(x) || cabe(par(x))) && (!par(x) || (total - sorteados.length > 1 && !sorteados.includes(par(x)))))
    );
    sorteados.push(...(par(item) ? [par(item), item] : [item]));
  }
  return sorteados;
}

// `tipo` é a etiqueta da peça ("Armadura pesada", "Arma de fogo leve"...) e `nome`, o nome dela.
export function sortearNotavel(categoria, nivel, random = defaultRandom, tipo = '', nome = '') {
  const patamar = POR_PATAMAR[nivel];
  if (!patamar) return [];
  const detalhes = [];

  const feituras = { arma: NOTAVEIS.feituraArma, escudo: NOTAVEIS.feituraEscudo }[categoria] || NOTAVEIS.feituraArmadura;
  const servem = feituras.filter((f) => (!SO_EM[f.nome] || SO_EM[f.nome].test(tipo)) && (f.nome !== 'Guarnecida' || corpoACorpo(tipo, nome)));
  const sorteadas = sortearSemRepetir(servem, random.int(...patamar.feituras), INCLUI, categoria, [], random);
  const nomes = sorteadas.map((f) => f.nome);
  for (const feitura of sorteadas) {
    if (/material raro/i.test(feitura.nome)) {
      // "De material raro" dá lugar ao material sorteado: "de Oricalco".
      const materiais = NOTAVEIS.material.filter((m) => (MATERIAL_DE_ARMA[m.nome] ?? categoria === 'arma') === (categoria === 'arma') && nomes.every((n) => combinam(categoria, n, m.nome)));
      const sorteado = random.pick(materiais);
      nomes.push(sorteado.nome);
      const material = resolverLinks(semInstrucao(sorteado), random);
      detalhes.push({ rotulo: 'Material', ...material, nome: `de ${material.nome}` });
    } else detalhes.push({ rotulo: 'Feitura', ...resolverLinks(semInstrucao(feitura), random) });
  }

  const encantos = { arma: NOTAVEIS.encantoArma, escudo: NOTAVEIS.encantoEscudo }[categoria] || NOTAVEIS.encantoArmadura;
  const cabem = encantos.filter((e) => e.nome !== 'Vorpal' || LAMINA_LONGA.test(nome));
  for (const encanto of sortearSemRepetir(cabem, random.int(...patamar.encantos), ENCANTO_INCLUI, categoria, nomes, random)) {
    detalhes.push({ rotulo: 'Encanto', ...resolverLinks(semInstrucao(encanto), random) });
  }

  // As propriedades são as mesmas das Quinquilharias; a Indecisa já vem com as suas duas.
  const { propriedade, duas = [] } = rolarPropriedade(PROPRIEDADES, random);
  for (const p of [propriedade, ...duas]) detalhes.push({ rotulo: 'Propriedade', ...p });
  return detalhes;
}

const nivelDe = (nivel, random) => (nivel === 'random' ? random.pick(PATAMARES) : nivel);

export function gerarPeca(opcoes = {}, random = defaultRandom) {
  const base = sortearBase(opcoes, random);
  const nivel = nivelDe(opcoes.nivel || COMUM, random);
  return {
    ...base,
    nivel,
    detalhes: sortearNotavel(base.categoria, nivel, random, base.tipo, base.nome),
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

// Um item de uma lista do vault, já com a tabela de onde veio.
const daLista = (lista, nome, wiki, ingerivel = () => false) => (random) => {
  const item = random.pick(lista);
  const { nome: resolvido, links } = resolverLinks(item, random);
  return { nome: resolvido, links, origem: { nome, wiki }, ingerivel: ingerivel(item.nome) };
};

// Os nomes de equipamentos.js vêm sem artigo e com maiúscula: "Cajado Mágico" -> "um cajado mágico".
const comoItem = (nome) => ({
  nome: nome === 'Componentes Mágicos' ? 'uma bolsa de componentes mágicos' : withArticle(nome).toLowerCase()
});

const FOCOS = WEAPON_CATEGORIES.magiaequip.map(comoItem);
const INSTRUMENTOS = WEAPON_CATEGORIES.instrumentos.map(comoItem);
const JOGOS = INVENTORY_GROUPS.find((g) => g.name === 'games').items.map((nome) => ({ nome }));

const umDe = (...sorteios) => (random) => random.pick(sorteios)(random);
const ehBebida = (nome) => /\bde bebida$/.test(nome);

// O 1d12 da nota Quinquilharias: quantas casas cada tabela ocupa e que tipo de item ela dá.
export const FONTES = [
  { key: 'bugiganga', nome: 'Bugigangas', casas: 3, tipo: 'objeto', sortear: daLista(BUGIGANGAS, 'Bugigangas', WIKI.bugigangas) },
  { key: 'aventura', nome: 'Itens de Aventura', casas: 2, tipo: 'objeto', sortear: daLista(ITENS_DE_AVENTURA, 'Itens de Aventura', WIKI.itensDeAventura) },
  { key: 'vestuario', nome: 'Vestuário', casas: 1, tipo: 'objeto', sortear: daLista(VESTUARIO, 'Vestuário', WIKI.vestuario) },
  { key: 'bolsa', nome: 'Bolsas e afins', casas: 1, tipo: 'objeto', sortear: daLista(BOLSAS, 'Bolsas e afins', WIKI.bolsas) },
  {
    key: 'foco', nome: 'Focos, instrumentos e jogos', casas: 1, tipo: 'objeto',
    sortear: umDe(
      daLista(FOCOS, 'Focos Arcanos', WIKI.focos),
      daLista(INSTRUMENTOS, 'Instrumentos Musicais', WIKI.instrumentos),
      daLista(JOGOS, 'Kit de Jogos', WIKI.jogos)
    )
  },
  { key: 'componente', nome: 'Componentes Mágicos', casas: 1, tipo: 'consumivel', sortear: daLista(COMPONENTES, 'Componentes Mágicos', WIKI.componentes) },
  { key: 'suprimento', nome: 'Suprimentos', casas: 1, tipo: 'consumivel', sortear: daLista(SUPRIMENTOS, 'Suprimentos', WIKI.suprimentos, ehBebida) },
  {
    key: 'alquimico', nome: 'Itens Alquímicos', casas: 1, tipo: 'consumivel',
    sortear: daLista(ALQUIMICOS, 'Itens Alquímicos', WIKI.alquimicos, (nome) => /antídoto|elixir|poção|veneno|álcool/.test(nome))
  },
  {
    key: 'culinario', nome: 'Comidas e bebidas', casas: 1, tipo: 'consumivel',
    sortear: umDe(
      daLista(CULINARIOS, 'Itens Culinários', WIKI.culinarios, () => true),
      daLista(BEBIDAS, 'Bebidas Comuns', WIKI.bebidas, () => true)
    )
  }
];

export const ORIGENS = [
  { key: 'todas', nome: 'Todas (1d12)' },
  { key: 'objeto', nome: 'Só objetos' },
  { key: 'consumivel', nome: 'Só consumíveis' },
  ...FONTES.map(({ key, nome }) => ({ key, nome }))
];

// Valor desconhecido (como os salvos por versões antigas) vale "Todas".
export const origemValida = (key) => (ORIGENS.some((o) => o.key === key) ? key : 'todas');

// Indecisa (objeto) e Dupla (consumível) rolam mais duas propriedades da mesma tabela.
const ROLA_DUAS = /^(Indecisa|Dupla)$/;

function rolarPropriedade(tabela, random) {
  const propriedade = random.pick(tabela);
  if (!ROLA_DUAS.test(propriedade.nome)) return { propriedade };
  return { propriedade, duas: random.sample(tabela.filter((p) => !ROLA_DUAS.test(p.nome)), 2) };
}

// Nota Quinquilharias: 1d12 para o item; 1d100 para a propriedade de um objeto ou
// 1d3 + 1d10 (Propriedades de Consumíveis) para a de um consumível.
export function gerarQuinquilharia({ origem = 'todas' } = {}, random = defaultRandom) {
  const chave = origemValida(origem);
  const fontes = FONTES.filter((f) => chave === 'todas' || f.tipo === chave || f.key === chave);
  const fonte = random.weighted(fontes, (f) => f.casas);
  const { ingerivel, ...item } = fonte.sortear(random);
  // O saco com esferas de metal é um suprimento durável: usa propriedade de objeto.
  const consumivel = fonte.tipo === 'consumivel' && !/esferas de metal/.test(item.nome);
  const tabela = consumivel
    ? PROPRIEDADES_CONSUMIVEIS.map((p) => ({ nome: p.nome, resumo: ingerivel ? p.ingerivel : p.naoIngerivel }))
    : PROPRIEDADES;

  return {
    ...item,
    consumivel,
    ...rolarPropriedade(tabela, random)
  };
}

// O que aparece embaixo do nome. (q.bebida só existe no histórico salvo na v0.11.5.)
export const detalhesDaQuinquilharia = (q) => [
  ...(q.bebida ? [{ rotulo: 'Bebida', nome: q.bebida }] : []),
  ...[q.propriedade, ...(q.duas || [])].map((p) => ({ rotulo: 'Propriedade', ...p }))
];

export function gerarQuinquilharias(opcoes = {}, random = defaultRandom) {
  const quantidade = Math.max(1, Number(opcoes.quantidade) || 1);
  const travadas = opcoes.travadas || [];
  const itens = Array.from({ length: quantidade }, (_, i) => travadas[i] || gerarQuinquilharia(opcoes, random));
  return { id: random.id(), itens };
}

export const quinquilhariaEmTexto = (q) =>
  `${capitalizar(q.nome)}${q.bebida ? ` (${q.bebida})` : ''}. ` +
  [q.propriedade, ...(q.duas || [])].map((p) => `${p.nome}: ${p.resumo}.`).join(' ');
export const quinquilhariasEmTexto = (lista) => lista.itens.map(quinquilhariaEmTexto).join('\n');
