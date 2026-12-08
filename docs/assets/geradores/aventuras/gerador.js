// Regras do Gerador de Aventuras: enredo, gancho, peças, boato, facções e recompensa.
// Segue a ordem das notas de Biblioteca/Tabelas/Aventuras. Não mexe na página;
// a tela fica em aventuras/interface.js.

import {
  AMEACAS,
  BOATOS,
  BUGIGANGAS,
  ELENCO,
  ENREDOS,
  EVENTOS,
  FACCOES,
  GANCHOS,
  ITENS_DE_AVENTURA,
  LOCAIS,
  NOTAVEIS,
  OBJETOS,
  PATAMARES,
  PROPRIEDADES,
  RECOMPENSAS
} from '../dados/aventuras.js';
import { ESTRUTURAS } from '../dados/enredos.js';
import { WEAPON_CATEGORIES } from '../dados/equipamentos.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';

export const RANDOM = 'random';

export const TABELAS = {
  elenco: { nome: 'Elenco', dados: ELENCO, wiki: 'biblioteca/tabelas/aventuras/elenco.md' },
  ameacas: { nome: 'Ameaças', dados: AMEACAS, wiki: 'biblioteca/tabelas/aventuras/ameacas.md' },
  locais: { nome: 'Locais', dados: LOCAIS, wiki: 'biblioteca/tabelas/aventuras/locais.md' },
  objetos: { nome: 'Objetos', dados: OBJETOS, wiki: 'biblioteca/tabelas/aventuras/objetos.md' },
  eventos: { nome: 'Eventos', dados: EVENTOS, wiki: 'biblioteca/tabelas/aventuras/eventos.md' }
};

export const OPCOES_PADRAO = {
  tracos: true, // "Uma camada a mais" dos locais
  detalhes: true, // o que cada objeto é (1d20), armas notáveis e quinquilharias
  faccoes: true, // perfil de facção para Guildas & Organizações e para o Conflito
  boato: true,
  recompensa: true
};

// '1d4' -> 1..4; '1d3+1' -> 2..4; '1d4-1' -> 0..3; 2 -> 2
export function rolar(dado, random = defaultRandom) {
  if (typeof dado === 'number') return dado;
  const m = /^(\d*)d(\d+)([+-]\d+)?$/.exec(String(dado ?? '1').trim());
  if (!m) return Number(dado) || 1;
  let total = Number(m[3] ?? 0);
  for (let i = 0; i < Number(m[1] || 1); i++) total += random.int(1, Number(m[2]));
  return total;
}

const porNome = (lista, nome) => lista.find((x) => x.nome === nome);

// ---------------------------------------------------------------- detalhes de cada tabela

// Arma ou armadura notável, com a sugestão de patamar da nota Armas e Armaduras Notáveis:
// Iniciante: Feitura ou Propriedade; Veterano: as duas; Campeão: + 1 Encanto; Lenda: + 2 Encantos.
export function armaNotavel(patamar, random = defaultRandom) {
  let tipo;
  let base;
  if (random.chance(0.5)) {
    tipo = 'arma';
    base = random.pick(WEAPON_CATEGORIES.armas);
  } else {
    const d6 = random.int(1, 6);
    tipo = d6 === 5 ? 'escudo' : 'armadura';
    base = ['Armadura leve', 'Armadura leve', 'Armadura pesada', 'Armadura pesada', 'Escudo', 'Elmo, manoplas ou outra peça'][d6 - 1];
  }
  const nivel = Math.max(0, PATAMARES.indexOf(patamar));
  const querFeitura = nivel > 0 || random.chance(0.5);
  const querPropriedade = nivel > 0 || !querFeitura;
  const encantos = nivel >= 3 ? 2 : nivel === 2 ? 1 : 0;

  const detalhes = [];
  if (querFeitura) {
    const feitura = random.pick(tipo === 'arma' ? NOTAVEIS.feituraArma : NOTAVEIS.feituraArmadura);
    detalhes.push({ rotulo: 'Feitura', ...feitura });
    if (/material raro/i.test(feitura.nome)) detalhes.push({ rotulo: 'Material', ...random.pick(NOTAVEIS.material) });
  }
  const tabelaEncanto = tipo === 'arma' ? NOTAVEIS.encantoArma : tipo === 'escudo' ? NOTAVEIS.encantoEscudo : NOTAVEIS.encantoArmadura;
  for (const encanto of random.sample(tabelaEncanto, encantos)) detalhes.push({ rotulo: 'Encanto', ...encanto });
  if (querPropriedade) detalhes.push({ rotulo: 'Propriedade', ...random.pick(PROPRIEDADES) });

  return { base, detalhes, wiki: 'biblioteca/tabelas/itens/armas-e-armaduras-notaveis.md' };
}

// Quinquilharia: 1d2 para o objeto (Bugigangas ou Itens de Aventura) e 1d100 para a propriedade.
export function quinquilharia(random = defaultRandom) {
  const deBugigangas = random.chance(0.5);
  const objeto = random.pick(deBugigangas ? BUGIGANGAS : ITENS_DE_AVENTURA);
  return {
    base: objeto.nome,
    links: objeto.links,
    origem: deBugigangas
      ? { nome: 'Bugigangas', wiki: 'biblioteca/tabelas/itens/bugigangas.md' }
      : { nome: 'Itens de Aventura', wiki: 'biblioteca/tabelas/itens/itens-de-aventura.md' },
    detalhes: [{ rotulo: 'Propriedade', ...random.pick(PROPRIEDADES) }],
    wiki: 'biblioteca/tabelas/itens/quinquilharias.md'
  };
}

export function gerarFaccao(random = defaultRandom) {
  return {
    tipo: random.pick(FACCOES.tipos).nome,
    traco: random.pick(FACCOES.tracos),
    poder: random.pick(FACCOES.poder),
    crise: random.pick(FACCOES.crise),
    plano: random.pick(FACCOES.plano),
    wiki: 'biblioteca/tabelas/aventuras/faccoes.md'
  };
}

export function gerarBoato(random = defaultRandom) {
  const sujeito = random.pick(BOATOS.sujeitos);
  const forma = random.pick(sujeito.formas);
  const tempo = random.pick(BOATOS.tempo);
  const verbo = random.pick(BOATOS.verbos);
  const descritor = random.pick(BOATOS.descritores);
  let frase = tempo.frase.replace(/\.+$/, '').trim();
  // Sujeito no plural ("Os nobres"): estiveram / estão / logo vão estar
  if (/^(os|as) /i.test(forma)) {
    frase = frase.replace(/^esteve(?=\s|$)/, 'estiveram').replace(/^está(?=\s|$)/, 'estão').replace(/\bvai estar\b/, 'vão estar');
  }
  return {
    sujeito: sujeito.nome,
    tempo: tempo.nome,
    texto: `Dizem que ${forma.charAt(0).toLowerCase()}${forma.slice(1)} ${frase} ${verbo}, e é algo ${descritor}.`,
    wiki: 'biblioteca/tabelas/aventuras/boatos.md'
  };
}

export function gerarRecompensa(random = defaultRandom) {
  return {
    recompensa: random.pick(RECOMPENSAS.recompensas),
    junto: random.pick(RECOMPENSAS.junto),
    wiki: 'biblioteca/tabelas/aventuras/recompensas.md'
  };
}

// ---------------------------------------------------------------- peças

// Sorteia uma categoria da tabela e o que vem com ela no patamar.
function sortearDaTabela(spec, contexto, random) {
  const { patamar, opcoes } = contexto;
  const tabela = TABELAS[spec.tabela];
  const lista = spec.papeis ? tabela.dados.filter((c) => spec.papeis.includes(c.nome)) : tabela.dados;
  const categoria = random.pick(lista);
  const peca = {
    tabela: spec.tabela,
    tabelaNome: tabela.nome,
    tabelaWiki: tabela.wiki,
    nome: categoria.nome,
    resumo: categoria.resumo,
    wiki: categoria.wiki,
    exemplo: categoria.exemplos?.[patamar] ?? null,
    detalhes: []
  };

  if (spec.tabela === 'elenco') {
    const lado = spec.lado ?? (random.chance(0.5) ? 'favor' : 'contra');
    peca.lado = lado;
    peca.motivacao = random.pick(lado === 'favor' ? categoria.aFavor : categoria.contra);
    if (spec.segredo) peca.segredo = true;
    if (spec.recusa && random.chance(spec.recusa)) peca.aviso = 'Ele não quer ser salvo.';
  }

  if (spec.tabela === 'locais') {
    if (spec.duplo) {
      const outro = random.pick(LOCAIS.filter((l) => l !== categoria));
      peca.segundo = { nome: outro.nome, wiki: outro.wiki, exemplo: outro.exemplos?.[patamar] ?? null };
    }
    if (opcoes.tracos && categoria.tracos?.length) {
      const traco = random.pick(categoria.tracos);
      peca.detalhes.push({ rotulo: 'Traço', ...traco });
    }
  }

  if (spec.tabela === 'objetos' && opcoes.detalhes) {
    if (categoria.itens?.length) {
      peca.detalhes.push({ rotulo: categoria.colunaTraco ?? 'O que é', ...random.pick(categoria.itens) });
    } else if (/^Armas/.test(categoria.nome)) {
      peca.item = armaNotavel(patamar, random);
    } else if (/^Quinquilharias/.test(categoria.nome)) {
      peca.item = quinquilharia(random);
    }
  }

  if (spec.tabela === 'ameacas' && opcoes.faccoes && (spec.faccao || /^Guildas/.test(categoria.nome))) {
    peca.faccao = gerarFaccao(random);
  }

  return peca;
}

// Uma peça do enredo (resolve as escolhas). O `spec` vai junto, para poder rolar só ela de novo.
export function gerarPeca(spec, contexto, random = defaultRandom) {
  const real = spec.escolha ? random.pick(spec.escolha) : spec;
  const peca = sortearDaTabela(real, contexto, random);
  peca.papel = spec.papel;
  if (real.papel && real.papel !== spec.papel) peca.subpapel = real.papel;
  peca.spec = spec;
  return peca;
}

// As peças de uma estrutura, já com as repetições (vezes) numeradas.
export function montarPecas(pecasSpec, contexto, random = defaultRandom) {
  const pecas = [];
  for (const spec of pecasSpec) {
    if (spec.seGancho && !spec.seGancho.includes(contexto.gancho?.nome)) continue;
    const vezes = rolar(spec.vezes ?? 1, random);
    for (let i = 0; i < vezes; i++) {
      const peca = gerarPeca({ ...spec, vezes: undefined }, contexto, random);
      pecas.push(peca);
    }
  }
  // Numera papéis repetidos: "Pista 1", "Pista 2"...
  const contagem = {};
  for (const p of pecas) contagem[p.spec.papel] = (contagem[p.spec.papel] ?? 0) + 1;
  const vistos = {};
  for (const p of pecas) {
    if (contagem[p.spec.papel] > 1) {
      vistos[p.spec.papel] = (vistos[p.spec.papel] ?? 0) + 1;
      p.numero = vistos[p.spec.papel];
    }
  }
  return pecas;
}

// ---------------------------------------------------------------- aventura

export function descreverAventura(aventura) {
  const { enredo, gancho, patamar, variante } = aventura;
  const tipo = variante ? `${enredo.nome} (${variante.toLowerCase()})` : enredo.nome;
  return (
    `Uma aventura de ${tipo} para um grupo de patamar ${patamar}. ${enredo.resumo}. ` +
    `Gancho: ${gancho.nome}, ${gancho.resumo.charAt(0).toLowerCase()}${gancho.resumo.slice(1)}.`
  );
}

// escolhas: { enredo: número ou 'random', patamar: nome ou 'random', opcoes: {...} }
export function gerarAventura(escolhas = {}, random = defaultRandom) {
  const opcoes = { ...OPCOES_PADRAO, ...escolhas.opcoes };
  const enredo =
    ENREDOS.find((e) => String(e.n) === String(escolhas.enredo)) ?? random.pick(ENREDOS);
  const patamar = PATAMARES.includes(escolhas.patamar) ? escolhas.patamar : random.pick(PATAMARES);
  const gancho = random.pick(GANCHOS[enredo.n]);
  const estrutura = ESTRUTURAS[enredo.n];
  const variante = estrutura.variantes ? random.pick(estrutura.variantes) : null;
  const contexto = { patamar, opcoes, gancho };

  let pecas = montarPecas((variante ?? estrutura).pecas, contexto, random);
  if (estrutura.faccoes) {
    const n = rolar(estrutura.faccoes, random);
    const lados = [];
    for (let i = 1; i <= n; i++) lados.push(...montarPecas(estrutura.porFaccao(i), contexto, random));
    pecas = [...lados, ...pecas];
  }

  const aventura = {
    id: `aventura-${random.id(6)}`,
    criadaEm: new Date().toISOString(),
    enredo: {
      n: enredo.n,
      nome: enredo.nome,
      resumo: enredo.resumo,
      objetivo: enredo.objetivo,
      arco: enredo.arco,
      wiki: enredo.wiki
    },
    variante: variante?.nome ?? null,
    patamar,
    opcoes,
    gancho: { ...gancho, wiki: `biblioteca/tabelas/aventuras/ganchos.md#${enredo.wiki.split('#')[1]}` },
    pecas,
    boato: opcoes.boato ? gerarBoato(random) : null,
    recompensa: opcoes.recompensa ? gerarRecompensa(random) : null
  };
  aventura.descricao = descreverAventura(aventura);
  return aventura;
}

// Rola de novo uma parte da aventura: 'gancho', 'boato', 'recompensa' ou o índice de uma peça.
export function rolarDeNovo(aventura, parte, random = defaultRandom) {
  const nova = structuredClone(aventura);
  const contexto = { patamar: nova.patamar, opcoes: nova.opcoes, gancho: nova.gancho };
  if (parte === 'gancho') {
    const atual = nova.gancho.nome;
    const outros = GANCHOS[nova.enredo.n].filter((g) => g.nome !== atual);
    nova.gancho = { ...random.pick(outros), wiki: nova.gancho.wiki };
  } else if (parte === 'boato') {
    nova.boato = gerarBoato(random);
  } else if (parte === 'recompensa') {
    nova.recompensa = gerarRecompensa(random);
  } else {
    const i = Number(parte);
    const antiga = nova.pecas[i];
    if (!antiga) return nova;
    const peca = gerarPeca(antiga.spec, contexto, random);
    if (antiga.numero) peca.numero = antiga.numero;
    nova.pecas[i] = peca;
  }
  nova.descricao = descreverAventura(nova);
  return nova;
}

// ---------------------------------------------------------------- texto para copiar

const detalheTexto = (d) => `${d.rotulo}: ${d.nome}${d.resumo ? ` (${d.resumo})` : ''}`;

export function rotuloPeca(peca) {
  return peca.numero ? `${peca.papel} ${peca.numero}` : peca.papel;
}

export function nomePeca(peca) {
  const nome = peca.segundo ? `${peca.nome} + ${peca.segundo.nome}` : peca.nome;
  if (peca.tabela !== 'elenco') return nome;
  return `${nome} (${peca.lado === 'favor' ? 'a favor' : 'contra'})`;
}

// A aventura inteira em Markdown, pronta para colar numa nota.
export function aventuraEmTexto(a) {
  const linhas = [`# ${a.enredo.nome}${a.variante ? ` (${a.variante})` : ''}`, '', `*${a.descricao}*`, ''];
  linhas.push(`- **Patamar:** ${a.patamar}`);
  linhas.push(`- **Objetivo:** ${a.enredo.objetivo}`);
  linhas.push(`- **Gancho:** ${a.gancho.nome}. ${a.gancho.resumo}.`);
  linhas.push(`- **Arco:** ${a.enredo.arco}`);
  linhas.push('', '## Peças', '');
  for (const p of a.pecas) {
    const sub = p.subpapel ? `, ${p.subpapel.charAt(0).toLowerCase()}${p.subpapel.slice(1)}` : '';
    let linha = `- **${rotuloPeca(p)}** (${p.tabelaNome}${sub}): ${nomePeca(p)}`;
    if (p.motivacao) linha += `. Motivação: ${p.motivacao}`;
    if (p.exemplo) linha += `. Ex.: ${p.exemplo}`;
    if (p.segundo?.exemplo) linha += `; ${p.segundo.exemplo}`;
    linhas.push(linha + '.');
    for (const d of p.detalhes) linhas.push(`    - ${detalheTexto(d)}`);
    if (p.item) {
      linhas.push(`    - ${p.item.base}`);
      for (const d of p.item.detalhes) linhas.push(`    - ${detalheTexto(d)}`);
    }
    if (p.faccao) {
      const f = p.faccao;
      linhas.push(`    - Facção: ${f.tipo} (${f.traco.nome.toLowerCase()}). Poder: ${f.poder.nome}. Problema: ${f.crise.nome}. Quer: ${f.plano.nome}.`);
    }
    if (p.aviso) linhas.push(`    - ${p.aviso}`);
  }
  if (a.boato || a.recompensa) linhas.push('', '## Extras', '');
  if (a.boato) linhas.push(`- **Boato:** ${a.boato.texto}`);
  if (a.recompensa) {
    linhas.push(`- **Recompensa:** ${a.recompensa.recompensa.nome} (${a.recompensa.recompensa.resumo}). Vem junto: ${a.recompensa.junto.nome} (${a.recompensa.junto.resumo.charAt(0).toLowerCase()}${a.recompensa.junto.resumo.slice(1)}).`);
  }
  return linhas.join('\n');
}
