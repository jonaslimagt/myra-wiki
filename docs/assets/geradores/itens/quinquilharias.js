// Tela do Gerador de Quinquilharias. As regras ficam em itens/gerador.js.

import { WIKI } from '../dados/armaduras.js';
import { ico } from '../nucleo/icones.js';
import { escapeHtml as e } from '../nucleo/texto.js';
import { ORIGENS, gerarQuinquilharias, quinquilhariasEmTexto } from './gerador.js';
import { checkbox, comLinks, link, minuscula, montar, option } from './comum.js';

const DEFAULTS = { origem: 'ambas', quantidade: 3, revisar: true };

function controlesHTML() {
  return `
    <div class="control-group">
      <h3>${ico('caixa')} Objeto</h3>
      <div class="control-row">
        <select id="trinket-origem" class="form-select">${ORIGENS.map((o) => option(o.key, o.nome)).join('')}</select>
      </div>
      <span class="attribute-helper-text">De onde vem o objeto: uma bugiganga sem valor ou um item de aventura comum.</span>
    </div>
    <div class="control-group">
      <h3>${ico('engrenagem')} Opções</h3>
      <div class="control-row">
        <select id="trinket-quantidade" class="form-select">
          ${[1, 2, 3, 4, 5, 6, 8, 10].map((n) => option(n, n === 1 ? '1 quinquilharia' : `${n} quinquilharias`)).join('')}
        </select>
      </div>
      ${checkbox('trinket-revisar', 'Incluir propriedades ainda em revisão (*)')}
      <span class="attribute-helper-text">Trave com o cadeado as que gostou e gere de novo: só as outras mudam.</span>
    </div>`;
}

function pecaHTML(q) {
  const p = q.propriedade;
  return `
    <div class="itens-peca__cabeca">
      <span class="itens-peca__nome">${comLinks(q.nome, q.links)}</span>
      <span class="itens-peca__tipo">${link(q.origem.wiki, q.origem.nome)}</span>
    </div>
    <ul class="itens-detalhes"><li><span class="itens-detalhe__rotulo">${link(WIKI.quinquilharias, 'Propriedade')}</span> <strong>${e(p.nome)}</strong>: ${e(minuscula(p.resumo))}${
      p.revisar ? ' <span class="itens-revisar" title="Ainda será revisada">*</span>' : ''
    }</li></ul>`;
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
      quantidade: Number($('#trinket-quantidade').value),
      revisar: $('#trinket-revisar').checked
    }),
    aplicarOpcoes: ($, s) => {
      $('#trinket-origem').value = s.origem;
      $('#trinket-quantidade').value = String(s.quantidade);
      $('#trinket-revisar').checked = s.revisar;
    },
    gerar: (opcoes, travadas) => gerarQuinquilharias({ ...opcoes, travadas }),
    cabecalho: (r) => ({
      titulo: r.itens.length === 1 ? 'Quinquilharia' : `${r.itens.length} Quinquilharias`,
      subtitulo: link(WIKI.quinquilharias, 'Quinquilharias')
    }),
    texto: quinquilhariasEmTexto,
    resumoHistorico: (r) => r.itens.map((q) => q.propriedade.nome).join(', ')
  });
}
