// Tela do Gerador de Quinquilharias. As regras ficam em itens/gerador.js.

import { WIKI } from '../dados/armaduras.js';
import { ico } from '../nucleo/icones.js';
import { escapeHtml as e } from '../nucleo/texto.js';
import { ORIGENS, detalhesDaQuinquilharia, gerarQuinquilharias, origemValida, quinquilhariasEmTexto } from './gerador.js';
import { comLinks, link, minuscula, montar, option } from './comum.js';

const DEFAULTS = { origem: 'todas', quantidade: 3 };

function controlesHTML() {
  return `
    <div class="control-group">
      <h3>${ico('caixa')} Objeto</h3>
      <div class="control-row">
        <select id="trinket-origem" class="form-select">${ORIGENS.map((o) => option(o.key, o.nome)).join('')}</select>
      </div>
      <span class="attribute-helper-text">De onde vem o item. Objetos rolam uma propriedade em 1d100; consumíveis, em Propriedades de Consumíveis.</span>
    </div>
    <div class="control-group">
      <h3>${ico('engrenagem')} Opções</h3>
      <div class="control-row">
        <select id="trinket-quantidade" class="form-select">
          ${[1, 2, 3, 4, 5, 6, 8, 10].map((n) => option(n, n === 1 ? '1 quinquilharia' : `${n} quinquilharias`)).join('')}
        </select>
      </div>
      <span class="attribute-helper-text">Trave com o cadeado as que gostou e gere de novo: só as outras mudam.</span>
    </div>`;
}

function pecaHTML(q) {
  const tabela = q.consumivel ? WIKI.propriedadesConsumiveis : WIKI.quinquilharias;
  return `
    <div class="itens-peca__cabeca">
      <span class="itens-peca__nome">${comLinks(q.nome, q.links)}</span>
      <span class="itens-peca__tipo">${link(q.origem.wiki, q.origem.nome)}</span>
    </div>
    <ul class="itens-detalhes">${detalhesDaQuinquilharia(q)
      .map(
        (d) =>
          `<li><span class="itens-detalhe__rotulo">${link(d.rotulo === 'Bebida' ? WIKI.bebidas : tabela, d.rotulo)}</span> <strong>${e(d.nome)}</strong>${
            d.resumo ? `: ${e(minuscula(d.resumo))}` : ''
          }</li>`
      )
      .join('')}</ul>`;
}

export function mount(root) {
  montar(root, {
    id: 'quinquilharias',
    titulo: 'Gerador de Quinquilharias',
    botao: 'Gerar Quinquilharias',
    vazio: 'Nenhuma quinquilharia para salvar!',
    placeholder: 'Clique em "Gerar Quinquilharias" para começar!',
    storeKey: 'myraTrinketGenerator',
    historyKey: 'myraTrinketHistory',
    defaults: DEFAULTS,
    controlesHTML,
    pecaHTML,
    lerOpcoes: ($) => ({
      origem: $('#trinket-origem').value,
      quantidade: Number($('#trinket-quantidade').value)
    }),
    aplicarOpcoes: ($, s) => {
      $('#trinket-origem').value = origemValida(s.origem);
      $('#trinket-quantidade').value = String(s.quantidade);
    },
    gerar: (opcoes, travadas) => gerarQuinquilharias({ ...opcoes, travadas }),
    cabecalho: (r) => ({
      titulo: r.itens.length === 1 ? 'Quinquilharia' : `${r.itens.length} Quinquilharias`,
      subtitulo: link(WIKI.quinquilharias, 'Quinquilharias')
    }),
    texto: quinquilhariasEmTexto,
    resumoHistorico: (r) => r.itens.map((q) => `${q.nome} (${q.propriedade.nome})`).join(', ')
  });
}
