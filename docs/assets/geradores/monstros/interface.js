// Tela do Gerador de Monstros. As regras ficam em monstros/gerador.js.

import { PATAMARES, WIKI } from '../dados/monstros.js';
import { ico } from '../nucleo/icones.js';
import { createHistory, createStore } from '../nucleo/armazenamento.js';
import { copyText, toast } from '../nucleo/avisos.js';
import { MENU_EXPORTAR, cliqueExportar } from '../nucleo/exportar.js';
import { bindShortcuts } from '../nucleo/teclado.js';
import { escapeHtml as e } from '../nucleo/texto.js';
import { wikiUrl } from '../nucleo/wiki.js';
import { COUNT_EACH_GROUP, COUNT_TABLE, generateMonster } from './gerador.js';

const DEFAULTS = { count: COUNT_TABLE, patamar: 'random', avoid: true, habitat: true, match: true, weakness: true };
const settings = createStore('myraMonsterGenerator', DEFAULTS);
const history = createHistory('myraMonsterHistory');

// Estilo das características no PDF (a janela de impressão não carrega o CSS da Wiki).
const CSS_PDF = `
  ul.monster-traits { display: block; list-style: none; margin-top: 4px; }
  ul.monster-traits li.monster-trait { display: flex; gap: 8px; align-items: baseline; padding: 4px 0; border-bottom: 1px dotted #dcd3c2; break-inside: avoid; }
  .monster-trait__nome { flex: 1; font-family: "Ventura Pulp DM", "DM Serif Display", serif; font-size: 12pt; }
  .monster-trait__grupo { color: #6b6259; font-size: 8pt; white-space: nowrap; }
  .monster-dica { color: #6b6259; font-size: 9pt; }
`;

const option = (value, label) => `<option value="${e(value)}">${e(label)}</option>`;
const link = (path, label) => {
  const url = wikiUrl(path);
  return url ? `<a href="${url}">${e(label)}</a>` : e(label);
};
const checkbox = (id, label) =>
  `<div class="control-row"><label class="checkbox-label"><input type="checkbox" id="${id}"> ${label}</label></div>`;

function layoutHTML() {
  return `
    <div class="generator-layout">
    <div class="action-buttons mesa-gerar">
      <button type="button" class="btn btn-primary" data-action="generate">${ico('dado')} Gerar Monstro</button>
      <button type="button" class="toggle-controls-btn" data-action="toggle-controls">
        <span class="icon">▼</span><span class="text">Mostrar opções</span>
      </button>
    </div>
    <div class="generator-controls">
      <div class="controls-grid monster-controls">
        <div class="control-group">
          <h3>${ico('pata')} Características</h3>
          <div class="control-row">
            <select id="monster-count" class="form-select">
              ${option(COUNT_TABLE, '2 a 4 (como na tabela)')}
              ${[2, 3, 4, 5, 6].map((n) => option(n, `${n} características`)).join('')}
              ${option(COUNT_EACH_GROUP, 'Uma de cada grupo')}
            </select>
          </div>
          <span class="attribute-helper-text">Clique no cadeado de uma característica no resultado para mantê-la ao gerar de novo.</span>
        </div>
        <div class="control-group">
          <h3>${ico('patamar')} Patamar</h3>
          <div class="control-row">
            <select id="monster-patamar" class="form-select">
              ${option('random', 'Aleatório')}
              ${PATAMARES.map((p) => option(p, p)).join('')}
            </select>
          </div>
          <span class="attribute-helper-text">Escolhe os exemplos de Ameaças e de Locais que aparecem no resultado.</span>
        </div>
        <div class="control-group">
          <h3>${ico('engrenagem')} Opções</h3>
          ${checkbox('monster-avoid', 'Evitar contradições (dois tamanhos, duas cores, cego e aguçado...)')}
          ${checkbox('monster-habitat', 'Sortear onde vive e o covil')}
          ${checkbox('monster-match', 'Combinar o local com as características')}
          ${checkbox('monster-weakness', 'Sortear ponto fraco')}
          <span class="attribute-helper-text">Algumas características trazem um material ou elemento (sal, prata, ferro frio, água benta...); sem elas, o ponto fraco vem dos instintos da fera.</span>
        </div>
      </div>
    </div>
    <div class="action-buttons mesa-guardar">
      <button type="button" class="btn btn-secondary" data-action="save">${ico('salvar')} Salvar</button>
    </div>
    <div class="output-content" data-role="output">
      <p class="placeholder">Clique em "Gerar Monstro" para começar!</p>
    </div>
    </div>
    <div class="generator-history">
      <div class="history-header">
        <h3>${ico('pergaminho')} Histórico</h3>
        <button type="button" class="btn btn-danger equip-clear-btn" data-action="clear">${ico('lixeira')} Limpar</button>
      </div>
      <div class="history-list" data-role="history"></div>
    </div>`;
}

function traitItem(trait, locked) {
  return `
    <li class="monster-trait">
      <button type="button" class="attribute-lock-btn${locked ? ' locked' : ''}" data-action="lock" data-trait="${e(trait.name)}"
        aria-pressed="${locked}" title="${locked ? 'Destravar' : 'Travar'}">${locked ? ico('cadeado') : ico('cadeado-aberto')}</button>
      <span class="monster-trait__nome">${link(WIKI.feras, trait.name)}</span>
      <span class="monster-trait__grupo" title="1d2: ${trait.d2}, 1d100: ${trait.d100}">${e(trait.group)} · ${trait.d2}/${trait.d100}</span>
    </li>`;
}

function field(label, value) {
  return `<div class="character-field"><span class="field-label">${label}</span><div class="field-value">${value}</div></div>`;
}

function resultHTML(monster, locked) {
  const habitat = monster.habitat;
  const lair = monster.lair;
  const weak = monster.weakness;
  const right = [
    weak &&
      field(
        `${ico('alvo')} Ponto fraco`,
        weak.kind === 'material'
          ? `<strong>${e(weak.name)}</strong> <span class="monster-dica">(por ser ${e(weak.source.toLowerCase())})</span>: ${e(weak.text)}`
          : `<strong>${e(weak.name)}</strong> <span class="monster-dica">(instinto, 1d20: ${weak.roll})</span>: ${e(weak.text)}`
      ),
    habitat &&
      field(
        `${ico('mapa')} Onde vive`,
        `<strong>${link(`${WIKI.locais}#${habitat.anchor}`, habitat.name)}</strong>: ${e(habitat.example)}`
      ),
    lair &&
      field(`${ico('caverna')} Covil`, `<strong>${link(WIKI.covil, lair.name)}</strong> (1d10: ${lair.roll}): ${e(lair.text)}`),
    field(
      `${ico('ideia')} Inspiração: ${e(monster.patamar)}`,
      `${e(monster.threatExamples)}. <span class="monster-dica">Veja ${link(WIKI.ameacas, 'Feras & Bestas Mágicas')}.</span>`
    )
  ]
    .filter(Boolean)
    .join('');

  return `
    <div class="character-card monster-card" data-export>
      <div class="character-card-header">
        <h3>${e(monster.title || 'Monstro')}</h3>
        <span class="character-class">${link(WIKI.ameacas, 'Feras & Bestas Mágicas')} • ${e(monster.patamar)}</span>
      </div>
      <div class="character-description">
        <strong>${ico('pena')} Descrição</strong>
        <blockquote class="description-text"><p>${e(monster.description)}</p></blockquote>
      </div>
      <div class="character-card-body two-column-layout">
        <div class="column"><div class="column-content">
          ${field(`${ico('pata')} Características (${monster.traits.length})`, `<ul class="monster-traits">${monster.traits.map((t) => traitItem(t, locked.has(t.name))).join('')}</ul>`)}
        </div></div>
        <div class="column"><div class="column-content">${right}</div></div>
      </div>
      <div class="character-card-footer">
        <div class="character-actions">
          <div class="character-buttons">
            <button type="button" class="btn btn-small" data-action="copy">${ico('copiar')} Copiar Descrição</button>${MENU_EXPORTAR}
          </div>
          <small class="character-id">ID: ${e(monster.id)}</small>
        </div>
      </div>
    </div>`;
}

function historyHTML(entries) {
  if (!entries.length) return '<p class="empty-history">Nenhum monstro salvo ainda.</p>';
  return entries
    .slice(0, 10)
    .map(
      (entry, index) => `
      <div class="history-item">
        <div class="history-item-header">
          <strong>${e(entry.result.title || 'Monstro')}</strong>
          <small>${new Date(entry.timestamp).toLocaleDateString('pt-BR')}</small>
        </div>
        <div class="history-item-body"><p>${e(entry.result.patamar)}${entry.result.habitat ? ` · ${e(entry.result.habitat.name)}` : ''}</p></div>
        <div class="history-item-actions">
          <button type="button" class="btn-history-load" data-action="load" data-index="${index}" title="Carregar">↻</button>
          <button type="button" class="btn-history-delete" data-action="delete" data-index="${index}" title="Remover">×</button>
        </div>
      </div>`
    )
    .join('');
}

export function mount(root) {
  root.innerHTML = layoutHTML();

  const $ = (selector) => root.querySelector(selector);
  const output = $('[data-role="output"]');
  const inputs = {
    count: $('#monster-count'),
    patamar: $('#monster-patamar'),
    avoid: $('#monster-avoid'),
    habitat: $('#monster-habitat'),
    match: $('#monster-match'),
    weakness: $('#monster-weakness')
  };
  const locked = new Set();
  let current = null;

  // Preferências salvas no navegador
  const saved = { ...DEFAULTS, ...settings.load() };
  inputs.count.value = String(saved.count);
  inputs.patamar.value = saved.patamar;
  inputs.avoid.checked = saved.avoid;
  inputs.habitat.checked = saved.habitat;
  inputs.match.checked = saved.match;
  inputs.weakness.checked = saved.weakness;

  const readOptions = () => ({
    count: inputs.count.value,
    patamar: inputs.patamar.value,
    avoid: inputs.avoid.checked,
    habitat: inputs.habitat.checked,
    match: inputs.match.checked,
    weakness: inputs.weakness.checked
  });

  function syncMatch() {
    inputs.match.disabled = !inputs.habitat.checked;
  }

  function show(monster) {
    current = monster;
    output.innerHTML = resultHTML(monster, locked);
  }

  function generate() {
    show(generateMonster({ ...readOptions(), locked: [...locked] }));
  }

  // PDF, imagem e JSON (o código de exportar usa o nome da ficha de aventureiro)
  const exportavel = () =>
    current && {
      dados: { ...current, id: `monstro-${current.id}` },
      elemento: output.querySelector('[data-export]'),
      opcoes: { css: CSS_PDF, origem: 'Gerador de Monstros', titulo: `${current.title || 'Monstro'} - Myra` }
    };

  function save() {
    if (!current) return toast('Nenhum monstro para salvar!', 'warning');
    renderHistory(
      history.add({ id: Date.now(), timestamp: new Date().toISOString(), result: current, title: current.title })
    );
    toast('Salvo no histórico!', 'success');
  }

  function renderHistory(entries = history.list()) {
    $('[data-role="history"]').innerHTML = historyHTML(entries);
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
      case 'generate': return generate();
      case 'save': return save();
      case 'copy': return current && copyText(current.description);
      case 'toggle-controls': return toggleControls();
      case 'lock': {
        const name = target.dataset.trait;
        if (locked.has(name)) locked.delete(name);
        else locked.add(name);
        return current && show(current);
      }
      case 'load': {
        const entry = history.list()[index];
        if (entry) {
          locked.clear();
          show(entry.result);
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

  Object.values(inputs).forEach((input) =>
    input.addEventListener('change', () => {
      settings.save(readOptions());
      syncMatch();
    })
  );
  bindShortcuts(root, { generate, save });

  syncMatch();
  renderHistory();
  toggleControls(); // controles começam abertos, como nos outros geradores
}
