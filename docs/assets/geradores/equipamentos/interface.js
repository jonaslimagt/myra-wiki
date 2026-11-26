// Tela do Gerador de Equipamentos. As regras ficam em equipamentos/gerador.js.

import { CLASSES } from '../dados/classes.js';
import { createHistory } from '../nucleo/armazenamento.js';
import { copyText, toast } from '../nucleo/avisos.js';
import { bindShortcuts } from '../nucleo/teclado.js';
import { escapeHtml as e } from '../nucleo/texto.js';
import { random } from '../nucleo/aleatorio.js';
import { equipmentItems, generateComplete, randomClassAndArchetype } from './gerador.js';

// Mesma chave da versão antiga, para manter o histórico.
const history = createHistory('myraUnifiedEquipmentHistory');

const INVENTORY_ONLY = 'inventory-only';
const option = (value, label) => `<option value="${e(value)}">${e(label)}</option>`;

function layoutHTML() {
  return `
    <div class="generator-header">
      <h2>🎒⚔️ Equipamento & Inventário</h2>
      <button type="button" class="toggle-controls-btn" data-action="toggle-controls">
        <span class="icon">▼</span><span class="text">Mostrar Controles</span>
      </button>
    </div>
    <div class="generator-controls">
      <div class="controls-grid equipment-controls">
        <div class="control-group side-by-side">
          <div class="side-by-side-container">
            <div class="side-by-side-item">
              <div class="archetype-container class-container">
                <label for="class-select" class="select-label">Classe:</label>
                <div class="control-row">
                  <select id="class-select" class="form-select">
                    ${option('random', '🎲 Classe Aleatória')}
                    ${option(INVENTORY_ONLY, '🎒 Apenas Inventário')}
                    ${Object.values(CLASSES).map((c) => option(c.id, c.name)).join('')}
                  </select>
                </div>
              </div>
            </div>
            <div class="side-by-side-item">
              <div class="archetype-container">
                <label for="archetype-select" class="select-label">Arquétipo:</label>
                <div class="control-row">
                  <select id="archetype-select" class="form-select"></select>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="control-group">
          <h3>⚙️ Opções</h3>
          <div class="control-row">
            <label class="checkbox-label"><input type="checkbox" id="show-details" checked> Mostrar detalhes completos</label>
          </div>
        </div>
      </div>
    </div>
    <div class="action-buttons">
      <button type="button" class="btn btn-primary" data-action="generate">🎲 Gerar</button>
      <button type="button" class="btn btn-secondary" data-action="save">💾 Salvar</button>
    </div>
    <div class="output-content" data-role="output">
      <p class="placeholder">Clique em "Gerar" para começar!</p>
    </div>
    <div class="generator-history">
      <div class="history-header">
        <h3>📜 Histórico</h3>
        <button type="button" class="btn btn-danger equip-clear-btn" data-action="clear">🗑️ Limpar</button>
      </div>
      <div class="history-list" data-role="history"></div>
    </div>
    <div class="generator-info">
      <h4>📝 Sobre este Gerador</h4>
      <p>Este gerador cria descrições completas no formato:</p>
      <ul>
        <li><strong>Com classe:</strong> "Um [Classe] usando [equipamento]. Carrega [recipiente] com [4 itens] e [dinheiro]."</li>
        <li><strong>Apenas inventário:</strong> "Um aventureiro que carrega [recipiente] com [4 itens] e [dinheiro]."</li>
      </ul>
    </div>`;
}

function resultHTML(result, showDetails) {
  const { equipment, inventory } = result;
  // Resultados salvos pela versão antiga não têm a lista de itens pronta.
  const items = equipment?.items ?? equipmentItems(equipment?.description);
  const details = `
    <div class="two-column-layout">
      ${
        items.length
          ? `<div class="column"><div class="column-content">
              <span class="field-label">⚔️ Equipamento</span>
              <div class="field-value">
                <ul class="equipment-item">${items.map((i) => `<li>${e(i)}</li>`).join('')}</ul>
                <div class="type-tag">Tipo: ${e(equipment.type)}</div>
              </div>
            </div></div>`
          : ''
      }
      <div class="column ${items.length ? '' : 'full-width'}"><div class="column-content">
        <span class="field-label">🎒 Inventário</span>
        <div class="field-value">
          <div><strong>Recipiente:</strong> ${e(inventory.container)}</div>
          <div><strong>Itens (${inventory.items.length}):</strong></div>
          <ul class="unified-items-list">${inventory.items.map((i) => `<li>${e(i)}</li>`).join('')}</ul>
        </div>
      </div></div>
    </div>
    <div class="character-field money-section equip-money">
      <span class="field-label">💰 Dinheiro</span>
      <div class="field-value money-breakdown">
        <div><strong>${e(inventory.money.formatted)}</strong></div>
        <div>Total em prata: ${inventory.money.totalFlorins.toFixed(1)} Florins</div>
      </div>
    </div>`;

  return `
    <div class="character-card">
      <div class="character-card-header">
        <h3>${e(result.className)}</h3>
        <span class="character-class">${result.type === 'complete' ? 'Equipamento + Inventário' : 'Apenas Inventário'}</span>
      </div>
      <div class="character-card-body">
        <div class="character-field">
          <span class="field-label">📝 Descrição Completa</span>
          <div class="field-value unified-description">${e(result.description)}</div>
        </div>
        ${showDetails ? details : ''}
      </div>
      <div class="character-card-footer">
        <div class="character-actions">
          <small>Gerado em ${new Date().toLocaleTimeString('pt-BR')}</small>
          <div><button type="button" class="btn btn-small" data-action="copy">📋 Copiar</button></div>
        </div>
      </div>
    </div>`;
}

function historyHTML(entries) {
  if (!entries.length) return '<p class="empty-history">Nenhum resultado salvo ainda.</p>';
  return entries
    .slice(0, 10)
    .map(
      (entry, index) => `
      <div class="history-item">
        <div class="history-item-header">
          <strong>${e(entry.title)}</strong>
          <small>${new Date(entry.timestamp).toLocaleDateString('pt-BR')}</small>
        </div>
        <div class="history-item-body"><p>${e(entry.result.description.slice(0, 70))}...</p></div>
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
  const classSelect = $('#class-select');
  const archetypeSelect = $('#archetype-select');
  const output = $('[data-role="output"]');
  let current = null;

  function refreshArchetypes() {
    const classData = CLASSES[classSelect.value];
    archetypeSelect.innerHTML =
      option('random', '🎲 Aleatório') +
      option('none', 'Sem arquétipo específico') +
      (classData?.archetypes ?? []).map((a) => option(a.name, a.name)).join('');
    archetypeSelect.disabled = !classData;
    if (!classData) archetypeSelect.value = 'none';
  }

  function show(result) {
    current = result;
    output.innerHTML = resultHTML(result, $('#show-details').checked);
  }

  function generate() {
    let classId = classSelect.value;
    let archetype = archetypeSelect.value;

    if (classId === 'random') {
      ({ classId, archetype } = randomClassAndArchetype());
    } else if (classId !== INVENTORY_ONLY) {
      const names = CLASSES[classId].archetypes.map((a) => a.name);
      if (archetype === 'random') archetype = random.pick(names);
      if (archetype === 'none') archetype = null;
    }
    show(generateComplete(classId, classId === INVENTORY_ONLY ? null : archetype));
  }

  function save() {
    if (!current) return toast('Nenhum resultado para salvar!', 'warning');
    const kind = current.type === 'complete' ? 'Equipamento + Inventário' : 'Inventário';
    renderHistory(
      history.add({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        result: current,
        title: `${current.className} - ${kind}`,
        type: 'unified'
      })
    );
    toast('Salvo no histórico!', 'success');
  }

  function renderHistory(entries = history.list()) {
    $('[data-role="history"]').innerHTML = historyHTML(entries);
  }

  function toggleControls() {
    const open = $('.generator-controls').classList.toggle('show');
    $('.toggle-controls-btn .icon').textContent = open ? '▲' : '▼';
    $('.toggle-controls-btn .text').textContent = open ? 'Ocultar Controles' : 'Mostrar Controles';
  }

  root.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target || !root.contains(target)) return;
    const index = Number(target.dataset.index);

    switch (target.dataset.action) {
      case 'generate': return generate();
      case 'save': return save();
      case 'copy': return current && copyText(current.description);
      case 'toggle-controls': return toggleControls();
      case 'load': {
        const entry = history.list()[index];
        if (entry) show(entry.result);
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

  classSelect.addEventListener('change', refreshArchetypes);
  $('#show-details').addEventListener('change', () => current && show(current));
  bindShortcuts(root, { generate, save });

  refreshArchetypes();
  renderHistory();
  toggleControls(); // controles começam abertos, como antes
}
