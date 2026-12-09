// Tela comum aos Geradores de Quinquilharias e de Armas e Armaduras: uma lista de peças,
// cada uma com cadeado, opções à esquerda, histórico e menu Exportar.

import { ico } from '../nucleo/icones.js';
import { createHistory, createStore } from '../nucleo/armazenamento.js';
import { copyText, toast } from '../nucleo/avisos.js';
import { MENU_EXPORTAR, cliqueExportar } from '../nucleo/exportar.js';
import { bindShortcuts } from '../nucleo/teclado.js';
import { escapeHtml as e } from '../nucleo/texto.js';
import { wikiUrl } from '../nucleo/wiki.js';

export const option = (value, label) => `<option value="${e(value)}">${e(label)}</option>`;
export const link = (path, label) => {
  const url = wikiUrl(path);
  return url ? `<a href="${url}">${e(label)}</a>` : e(label);
};
export const comLinks = (texto, links = []) =>
  (links || []).reduce((html, l) => html.replace(e(l.texto), link(l.wiki, l.texto)), e(texto));
export const minuscula = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : '');
export const checkbox = (id, label) =>
  `<div class="control-row"><label class="checkbox-label"><input type="checkbox" id="${id}"> ${label}</label></div>`;

// Estilo da lista no PDF (a janela de impressão não carrega o CSS da Wiki).
export const CSS_PDF = `
  ol.itens-lista { display: block; list-style: none; margin: 4px 0 0; padding: 0; }
  ol.itens-lista li.itens-peca { padding: 6px 0; border-bottom: 1px dotted #dcd3c2; break-inside: avoid; }
  .itens-peca__nome { font-family: "Ventura Pulp DM", "DM Serif Display", serif; font-size: 13pt; }
  .itens-peca__tipo { color: #6b6259; font-size: 8pt; }
  .itens-peca__resumo { margin: 2px 0 0; font-style: italic; color: #4a433c; }
  ul.itens-detalhes { list-style: none; margin: 2px 0 0; padding: 0; }
  ul.itens-detalhes li { padding: 1px 0; }
  .itens-detalhe__rotulo { color: #6b6259; font-size: 7.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; margin-right: 4px; }
  .attribute-lock-btn { display: none; }
`;

export function detalhesHTML(detalhes) {
  if (!detalhes || !detalhes.length) return '';
  return `<ul class="itens-detalhes">${detalhes
    .map(
      (d) =>
        `<li><span class="itens-detalhe__rotulo">${e(d.rotulo)}</span> <strong>${comLinks(d.nome, d.links)}</strong>${
          d.resumo ? `: ${comLinks(minuscula(d.resumo), d.links)}` : ''
        }${d.revisar ? ' <span class="itens-revisar" title="Ainda será revisada">*</span>' : ''}</li>`
    )
    .join('')}</ul>`;
}

// config: {
//   id, titulo, botao, vazio, placeholder, storeKey, historyKey, defaults,
//   controlesHTML(), lerOpcoes($), aplicarOpcoes($, saved), gerar(opcoes, travadas),
//   pecaHTML(peca), cabecalho(resultado, opcoes) -> {titulo, subtitulo}, texto(resultado),
//   resumoHistorico(resultado), aoMudar($)
// }
export function montar(root, config) {
  const settings = createStore(config.storeKey, config.defaults);
  const history = createHistory(config.historyKey);

  root.innerHTML = `
    <div class="generator-layout">
    <div class="action-buttons mesa-gerar">
      <button type="button" class="btn btn-primary" data-action="generate">${ico('dado')} ${e(config.botao)}</button>
      <button type="button" class="toggle-controls-btn" data-action="toggle-controls">
        <span class="icon">▼</span><span class="text">Mostrar opções</span>
      </button>
    </div>
    <div class="generator-controls">
      <div class="controls-grid itens-controls">${config.controlesHTML()}</div>
    </div>
    <div class="action-buttons mesa-guardar">
      <button type="button" class="btn btn-secondary" data-action="save">${ico('salvar')} Salvar</button>
    </div>
    <div class="output-content" data-role="output">
      <p class="placeholder">${e(config.placeholder)}</p>
    </div>
    </div>
    <div class="generator-history">
      <div class="history-header">
        <h3>${ico('pergaminho')} Histórico</h3>
        <button type="button" class="btn btn-danger equip-clear-btn" data-action="clear">${ico('lixeira')} Limpar</button>
      </div>
      <div class="history-list" data-role="history"></div>
    </div>`;

  const $ = (selector) => root.querySelector(selector);
  const output = $('[data-role="output"]');
  const travadas = new Set(); // posições travadas
  let atual = null;

  config.aplicarOpcoes($, { ...config.defaults, ...settings.load() });

  function mostrar(resultado) {
    atual = resultado;
    const { titulo, subtitulo } = config.cabecalho(resultado);
    output.innerHTML = `
      <div class="character-card itens-card" data-export>
        <div class="character-card-header">
          <h3>${e(titulo)}</h3>
          <span class="character-class">${subtitulo}</span>
        </div>
        <div class="character-card-body">
          <ol class="itens-lista">${resultado.itens
            .map((peca, i) => {
              const trava = travadas.has(i);
              return `<li class="itens-peca">
                <button type="button" class="attribute-lock-btn${trava ? ' locked' : ''}" data-action="lock" data-index="${i}"
                  aria-pressed="${trava}" title="${trava ? 'Destravar' : 'Travar'}">${trava ? ico('cadeado') : ico('cadeado-aberto')}</button>
                <div class="itens-peca__corpo">${config.pecaHTML(peca)}</div>
              </li>`;
            })
            .join('')}</ol>
        </div>
        <div class="character-card-footer">
          <div class="character-actions">
            <div class="character-buttons">
              <button type="button" class="btn btn-small" data-action="copy">${ico('copiar')} Copiar Texto</button>${MENU_EXPORTAR}
            </div>
            <small class="character-id">ID: ${e(resultado.id)}</small>
          </div>
        </div>
      </div>`;
  }

  function gerar() {
    const opcoes = config.lerOpcoes($);
    const fixas = atual ? atual.itens.map((peca, i) => (travadas.has(i) ? peca : null)) : [];
    for (const i of [...travadas]) if (i >= Number(opcoes.quantidade)) travadas.delete(i);
    mostrar(config.gerar(opcoes, fixas));
  }

  const exportavel = () =>
    atual && {
      dados: { ...atual, id: `${config.id}-${atual.id}` },
      elemento: output.querySelector('[data-export]'),
      opcoes: { css: CSS_PDF, origem: config.titulo, titulo: `${config.cabecalho(atual).titulo} - Myra` }
    };

  function salvar() {
    if (!atual) return toast(config.vazio, 'warning');
    renderHistory(history.add({ id: Date.now(), timestamp: new Date().toISOString(), result: atual }));
    toast('Salvo no histórico!', 'success');
  }

  function renderHistory(entries = history.list()) {
    $('[data-role="history"]').innerHTML = entries.length
      ? entries
          .slice(0, 10)
          .map(
            (entry, index) => `
        <div class="history-item">
          <div class="history-item-header">
            <strong>${e(config.cabecalho(entry.result).titulo)}</strong>
            <small>${new Date(entry.timestamp).toLocaleDateString('pt-BR')}</small>
          </div>
          <div class="history-item-body"><p>${e(config.resumoHistorico(entry.result))}</p></div>
          <div class="history-item-actions">
            <button type="button" class="btn-history-load" data-action="load" data-index="${index}" title="Carregar">↻</button>
            <button type="button" class="btn-history-delete" data-action="delete" data-index="${index}" title="Remover">×</button>
          </div>
        </div>`
          )
          .join('')
      : `<p class="empty-history">Nada salvo ainda.</p>`;
  }

  function toggleControls() {
    const open = $('.generator-controls').classList.toggle('show');
    $('.toggle-controls-btn .icon').textContent = open ? '▲' : '▼';
    $('.toggle-controls-btn .text').textContent = open ? 'Esconder opções' : 'Mostrar opções';
  }

  root.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target || !root.contains(target)) return;
    const index = Number(target.dataset.index);
    if (cliqueExportar(target, exportavel)) return;

    switch (target.dataset.action) {
      case 'generate': return gerar();
      case 'save': return salvar();
      case 'copy': return atual && copyText(config.texto(atual));
      case 'toggle-controls': return toggleControls();
      case 'lock':
        if (travadas.has(index)) travadas.delete(index);
        else travadas.add(index);
        return atual && mostrar(atual);
      case 'load': {
        const entry = history.list()[index];
        if (entry) {
          travadas.clear();
          mostrar(entry.result);
        }
        return;
      }
      case 'delete':
        renderHistory(history.remove(index));
        return toast('Removido do histórico!');
      case 'clear':
        if (!confirm('Limpar todo o histórico?')) return;
        history.clear();
        renderHistory([]);
        return toast('Histórico limpo!', 'success');
    }
  });

  root.querySelectorAll('.generator-controls select, .generator-controls input').forEach((input) =>
    input.addEventListener('change', () => {
      settings.save(config.lerOpcoes($));
      if (config.aoMudar) config.aoMudar($);
    })
  );
  bindShortcuts(root, { generate: gerar, save: salvar });

  if (config.aoMudar) config.aoMudar($);
  renderHistory();
  toggleControls(); // controles começam abertos, como nos outros geradores
}
