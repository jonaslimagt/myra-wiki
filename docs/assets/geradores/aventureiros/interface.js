// Tela do Gerador de Aventureiros: campos, travas, ficha, histórico e exportação.
// As regras de sorteio ficam em aventureiros/gerador.js.

import { CLASSES } from '../dados/classes.js';
import { ico } from '../nucleo/icones.js';
import { SPECIES } from '../dados/especies.js';
import {
  ARCONTES,
  ATTRIBUTES,
  COMPLICATIONS,
  GUILD_ORIGIN,
  ORGANIZATION_ORIGIN,
  ORGANIZATION_STATUS,
  ORGANIZATIONS,
  ORIGINS
} from '../dados/personagem.js';
import { createHistory, createStore } from '../nucleo/armazenamento.js';
import { copyText, toast } from '../nucleo/avisos.js';
import { exportCharacter } from '../nucleo/exportar.js';
import { bindShortcuts } from '../nucleo/teclado.js';
import { capitalize, escapeHtml as e } from '../nucleo/texto.js';
import { bindPreviews } from '../nucleo/previa.js';
import { wikiUrl } from '../nucleo/wiki.js';
import { DETAIL_MODES, generateDetails } from './detalhes.js';
import {
  NONE,
  RANDOM,
  SPECIES_TABLE,
  arconteLabel,
  devotionRules,
  focusAbbrev,
  generateAdventurer,
  preferredAttributes,
  traitLabel
} from './gerador.js';

// As chaves de armazenamento são as mesmas da versão antiga, para manter o histórico.
const settings = createStore('myraCharacterGenerator', { locks: {}, lockedValues: {} });
// Opções. Padrão: espécies todas iguais; organizações de Myra ligadas; detalhes básicos.
const DEFAULT_OPTIONS = { speciesTable: false, organizations: true, details: 'basico' };
const history = createHistory('myraCharacterHistory');

// Campo da tela -> nome da escolha em generateAdventurer().
const FIELDS = {
  race: 'species',
  subtype: 'subtype',
  class: 'class',
  archetype: 'archetype',
  origin: 'origin',
  'primary-attribute': 'primary',
  'secondary-attribute': 'secondary',
  devotion: 'devotion',
  complication: 'complication',
  organization: 'organization',
  'organization-status': 'organizationStatus',
  'trait-0': 'trait0',
  'trait-1': 'trait1',
  'trait-2': 'trait2'
};

// Quantos seletores de características adicionais existem (a espécie com mais tabelas, o Oni, tem 3).
const TRAIT_SLOTS = 3;

// Origens no seletor: Membro de Organização aparece logo depois de Membro de Guilda quando ligada.
const originOptions = (useOrganizations) =>
  ORIGINS.flatMap((o) => (o === GUILD_ORIGIN && useOrganizations ? [o, ORGANIZATION_ORIGIN] : [o]))
    .map((o) => option(o, capitalize(o)))
    .join('');
const checkbox = (id, label) =>
  `<label class="attribute-helper-text generator-option"><input type="checkbox" id="${id}"> ${label}</label>`;

const randomOption = '<option value="random">Aleatório</option>';
const option = (value, label) => `<option value="${e(value)}">${e(label)}</option>`;
const lockButton = (field, extraClass = 'lock-btn') =>
  `<button type="button" class="${extraClass}" data-field="${field}" title="Travar/destravar">${ico('cadeado-aberto')}</button>`;
const link = (path, label) => {
  const url = wikiUrl(path);
  return url ? `<a href="${url}">${e(label)}</a>` : e(label);
};
// A nota do arquétipo fica na mesma pasta da nota da classe (ex.: biblioteca/classes/arcanista/bruxo.md).
const slug = (text) =>
  text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^\w\s-]/g, '').replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
const archetypeWiki = (classData, archetype) =>
  classData?.wiki && archetype ? classData.wiki.replace(/[^/]*$/, `${slug(archetype)}.md`) : null;

function controlsHTML() {
  const attributes = Object.entries(ATTRIBUTES).map(([key, a]) => option(key, a.abbrev)).join('');
  return `
    <div class="control-group race-group">
      <h3>${ico('especie')} Espécie</h3>
      <div class="control-row">
        <select id="race-select" class="form-select">${randomOption}${Object.values(SPECIES)
          .map((s) => option(s.id, s.name))
          .join('')}</select>
        ${lockButton('race')}
      </div>
      ${checkbox('option-species-table', 'Seguir a tabela de ancestralidades (espécies comuns aparecem mais)')}
      <div id="subtype-container" class="subtype-container" hidden>
        <label for="subtype-select">Subtipo:</label>
        <div class="control-row">
          <select id="subtype-select" class="form-select">${randomOption}</select>
          ${lockButton('subtype')}
        </div>
      </div>
      <div id="traits-container" class="subtype-container traits-container" hidden>
        ${Array.from({ length: TRAIT_SLOTS }, (_, i) => `
        <div id="trait-${i}-container" hidden>
          <label for="trait-${i}-select" id="trait-${i}-label">Característica:</label>
          <div class="control-row">
            <select id="trait-${i}-select" class="form-select">${randomOption}</select>
            ${lockButton(`trait-${i}`)}
          </div>
        </div>`).join('')}
      </div>
    </div>

    <div class="control-group class-group">
      <h3>${ico('espadas')} Classe</h3>
      <div class="control-row">
        <select id="class-select" class="form-select">${randomOption}${Object.values(CLASSES)
          .map((c) => option(c.id, c.name))
          .join('')}</select>
        ${lockButton('class')}
      </div>
      <div class="archetype-container">
        <label for="archetype-select">Arquétipo:</label>
        <div class="control-row">
          <select id="archetype-select" class="form-select">${randomOption}</select>
          ${lockButton('archetype')}
        </div>
      </div>
    </div>

    <div class="control-group origin-group">
      <h3>${ico('mascaras')} Origem</h3>
      <div class="control-row">
        <select id="origin-select" class="form-select">${randomOption}${originOptions(true)}</select>
        ${lockButton('origin')}
      </div>
      ${checkbox('option-organizations', 'Usar as Organizações de Myra')}
      <div id="organization-container" class="subtype-container" hidden>
        <label for="organization-select">Organização:</label>
        <div class="control-row">
          <select id="organization-select" class="form-select">${randomOption}${ORGANIZATIONS.map((o) => option(o.id, o.name)).join('')}</select>
          ${lockButton('organization')}
        </div>
        <label for="organization-status-select">Vínculo:</label>
        <div class="control-row">
          <select id="organization-status-select" class="form-select">${randomOption}${ORGANIZATION_STATUS.map((st) => option(st.id, st.label)).join('')}</select>
          ${lockButton('organization-status')}
        </div>
        <span class="attribute-helper-text">Membros da Igreja do Fim nunca são devotos.</span>
      </div>
    </div>

    <div class="control-group attribute-group">
      <h3>${ico('alvo')} Foco em Atributo(s)</h3>
      <div class="dual-attribute-selector">
        <div class="attribute-row">
          <div class="attribute-field">
            <label class="attribute-label" for="primary-attribute-select">Atributo Primário:</label>
            <div class="control-row">
              <select id="primary-attribute-select" class="attribute-select">${randomOption}${attributes}</select>
              ${lockButton('primary-attribute', 'attribute-lock-btn')}
            </div>
          </div>
          <div class="attribute-field">
            <label class="attribute-label" for="secondary-attribute-select">Atributo Secundário:</label>
            <div class="control-row">
              <select id="secondary-attribute-select" class="attribute-select">${randomOption}${option(NONE, 'Nenhum')}${attributes}</select>
              ${lockButton('secondary-attribute', 'attribute-lock-btn')}
            </div>
          </div>
        </div>
        <span class="attribute-helper-text">Escolha até 2 atributos diferentes. ✦ marca os preferidos do arquétipo.</span>
      </div>
    </div>

    <div class="control-group devotion-group">
      <h3>${ico('oracao')} Devoção</h3>
      <div class="control-row">
        <select id="devotion-select" class="form-select">${randomOption}</select>
        ${lockButton('devotion')}
      </div>
      <span class="attribute-helper-text">Em Aleatório: 80% sem devoção e 20% com um arconte. Clérigos, druidas, paladinos e carrascos sempre têm devoção.</span>
    </div>

    <div class="control-group complication-group">
      <h3>${ico('aviso')} Complicação</h3>
      <div class="control-row">
        <select id="complication-select" class="form-select">${randomOption}${COMPLICATIONS.map((c) => option(c, capitalize(c))).join('')}</select>
        ${lockButton('complication')}
      </div>
    </div>

    <div class="control-group details-group">
      <h3>${ico('pergaminho')} Detalhes do Aventureiro</h3>
      <select id="details-mode" class="form-select">${DETAIL_MODES.map((m) => option(m.id, m.label)).join('')}</select>
      <span class="attribute-helper-text">Rola nas ${link('biblioteca/tabelas/caracteristicas/caracteristicas.md', 'tabelas de Características')}. Os detalhes só dão cor: nunca repetem a complicação, a origem ou a devoção.</span>
    </div>`;
}

function layoutHTML() {
  return `
    <div class="generator-layout">
      <div class="action-buttons mesa-gerar">
        <button type="button" class="btn btn-primary generate-btn" data-action="generate">${ico('brilho')} Gerar Personagem</button>
        <button type="button" class="toggle-controls-btn" data-action="toggle-controls">
          <span class="icon">▼</span><span class="text">Mostrar opções</span>
        </button>
      </div>
      <div class="generator-controls">
        <div class="controls-grid generator-bundle-controls">${controlsHTML()}</div>
      </div>
      <div class="action-buttons mesa-guardar">
        <button type="button" class="btn btn-secondary save-btn" data-action="save">${ico('salvar')} Salvar</button>
        <button type="button" class="btn btn-danger clear-btn" data-action="clear">${ico('lixeira')} Limpar Tudo</button>
      </div>
      <div class="output-content" data-role="output">
        <p class="placeholder">Clique em "Gerar Personagem" para começar!</p>
      </div>
    </div>
    <div class="myra-generator-history">
      <h2>${ico('pergaminho')} Histórico de Personagens</h2>
      <div class="history-list" data-role="history"></div>
    </div>`;
}

function field(label, value) {
  return `<div class="character-field"><span class="field-label">${label}</span><span class="field-value">${value}</span></div>`;
}

function listField(label, items, empty, listClass, extra = '') {
  if (!items.length) return field(label, empty);
  const list = `<ul class="${listClass}">${items.map((i) => `<li>${e(i)}</li>`).join('')}</ul>`;
  return field(`${label} (${items.length})`, extra + list);
}

// Características adicionais da espécie (só aparecem nas espécies que têm tabelas).
function traitsField(traits) {
  if (!traits?.length) return '';
  const items = traits.map((t) =>
    t.name ? `<li><strong>${e(t.name)}:</strong> ${e(t.value)}</li>` : `<li>${e(t.value)}</li>`
  );
  return field(`${ico('brilho')} Características Adicionais`, `<ul class="traits-list" style="margin: 0.2em 0 0; padding-left: 1.1em;">${items.join('')}</ul>`);
}

// Detalhes do Aventureiro: cada campo leva à tabela de Características de onde saiu.
function detailValue(d) {
  const phrase = d.phrase ? ` <span class="detail-phrase">${e(d.phrase)}</span>` : '';
  const note = d.note ? ` <em class="detail-note">(${e(d.note)})</em>` : '';
  return `<strong>${e(d.value)}</strong>${phrase}${note}`;
}

function detailsHTML(details) {
  if (!details?.items?.length) return '';
  const fields = details.items.map((d) => {
    const value = d.list
      ? `<ul class="details-list">${d.list
          .map((l) => `<li title="${e(l.phrase ?? '')}">${l.label ? `${e(l.label)}: ` : ''}<strong>${e(l.value)}</strong>${l.note ? ` <em class="detail-note">(${e(l.note)})</em>` : ''}</li>`)
          .join('')}</ul>`
      : detailValue(d);
    return field(link(d.wiki, d.label), value);
  });
  const half = Math.ceil(fields.length / 2);
  return `
      <div class="character-details">
        <strong class="details-title">${ico('pergaminho')} Detalhes do Aventureiro</strong>
        <div class="character-card-body two-column-layout details-body">
          <div class="column left-column"><div class="column-content">${fields.slice(0, half).join('')}</div></div>
          <div class="column right-column"><div class="column-content">${fields.slice(half).join('')}</div></div>
        </div>
      </div>`;
}

const fullText = (character) => [character.description, character.details?.text].filter(Boolean).join('\n\n');

function cardHTML(character) {
  const species = SPECIES[character.race.id];
  const subtype = species?.subtypes.find((s) => s.name === character.race.subtype);
  const classData = CLASSES[character.class.id];
  const arconte = ARCONTES.find((a) => a.id === character.devotion?.id);
  const equipment = character.equipmentData?.items ?? [];
  const inventory = character.inventoryData;
  const money = inventory?.money;

  const speciesName = `${character.race.name}${character.race.subtype ? ` ${character.race.subtype}` : ''}`;
  const devotion = arconte
    ? character.devotionDisplay.replace(arconte.name, link(arconte.wiki, arconte.name))
    : e(character.devotionDisplay || 'Sem devoções');
  const organization = ORGANIZATIONS.find((o) => o.id === character.organization?.id);
  const origin = organization
    ? e(character.origin).replace(e(organization.name), link(organization.wiki, organization.name))
    : e(character.origin);

  return `
    <div class="character-card" id="character-sheet" data-export>
      <div class="character-card-header">
        <h3>${link(subtype?.wiki || species?.wiki, speciesName)}</h3>
        <span class="character-class">${link(classData?.wiki, character.class.name)}${character.class.archetype ? ` • ${link(archetypeWiki(classData, character.class.archetype), character.class.archetype)}` : ''}</span>
      </div>
      <div class="character-description">
        <strong>${ico('pena')} Descrição Completa</strong>
        <blockquote class="description-text"><p>${e(character.description)}</p></blockquote>
      </div>
      <div class="character-card-body two-column-layout">
        <div class="column left-column"><div class="column-content">
          ${field(`${ico('mascaras')} Origem`, origin)}
          ${field(`${ico('alvo')} Foco em Atributo(s)`, e(focusAbbrev(character.focus)))}
          ${field(`${ico('oracao')} Devoção`, devotion)}
          ${field(`${ico('aviso')} Complicação`, e(character.complication))}
          ${traitsField(character.traits)}
        </div></div>
        <div class="column right-column"><div class="column-content">
          ${listField(`${ico('espadas')} Equipamento`, equipment, 'Nenhum', 'equipment-list')}
          ${listField(`${ico('mochila')} Inventário`, inventory?.items ?? [], 'Vazio', 'inventory-list', inventory?.container ? `<div><strong>Recipiente:</strong> ${e(inventory.container)}</div>` : '')}
          ${
            money
              ? `<div class="character-field money-section adventurer-money">
                  <span class="field-label">${ico('moedas')} Dinheiro</span>
                  <div class="field-value money-breakdown">
                    <div><strong>${e(money.formatted)}</strong></div>
                    <div>Total em prata: ${money.totalFlorins.toFixed(1)} Florins</div>
                  </div>
                </div>`
              : field(`${ico('moedas')} Dinheiro`, 'Nenhum')
          }
        </div></div>
      </div>
      ${detailsHTML(character.details)}
      <div class="character-card-footer">
        <div class="character-actions">
          <div class="character-buttons">
            <button type="button" class="btn btn-small" data-action="copy">${ico('copiar')} Copiar Descrição</button>
            <button type="button" class="btn btn-small" data-action="reroll-details" title="Rola só os detalhes de novo, sem mudar o resto">${ico('dado')} Novos detalhes</button>
            <div class="export-menu">
              <button type="button" class="btn btn-small" data-action="export-menu">${ico('exportar')} Exportar</button>
              <div class="export-dropdown" hidden>
                <button type="button" data-export="pdf">${ico('pagina')} PDF</button>
                <button type="button" data-export="png">${ico('imagem')} Imagem</button>
                <button type="button" data-export="json">${ico('dados-json')} JSON</button>
              </div>
            </div>
          </div>
          <small class="character-id">ID: ${e(character.id)}</small>
        </div>
      </div>
    </div>`;
}

function historyHTML(entries) {
  if (!entries.length) return '<p class="empty-history">Nenhum personagem salvo ainda.</p>';
  return entries
    .map(
      (c, index) => `
      <div class="history-card">
        <div class="history-card-header">
          <strong>${e(c.race.name)}${c.race.subtype ? ` ${e(c.race.subtype)}` : ''}</strong>
          <span class="history-class">${e(c.class.name)}${c.class.archetype ? ` ${e(c.class.archetype)}` : ''}</span>
        </div>
        <div class="history-card-body">
          <p><strong>Origem:</strong> ${e(c.origin)}</p>
          <p><strong>Foco em Atributo(s):</strong> ${e(focusAbbrev(c.focus))}</p>
          <p><strong>Complicação:</strong> ${e(c.complication)}</p>
        </div>
        <div class="history-card-footer">
          <button type="button" class="load-history-btn" data-action="load" data-index="${index}">Carregar</button>
          <small>${new Date(c.savedAt || c.timestamp).toLocaleDateString('pt-BR')}</small>
        </div>
      </div>`
    )
    .join('');
}

export function mount(root) {
  root.innerHTML = layoutHTML();
  bindPreviews(root);

  const $ = (selector) => root.querySelector(selector);
  const select = (name) => $(`#${name}-select`);
  const output = $('[data-role="output"]');
  let state = settings.load();
  state.options = { ...DEFAULT_OPTIONS, ...state.options };
  let current = null;

  // Versões antigas guardavam o histórico junto com as travas.
  if (Array.isArray(state.history)) {
    if (!history.list().length) state.history.slice().reverse().forEach((entry) => history.add(entry));
    delete state.history;
    settings.save(state);
  }

  const saveSettings = () => settings.save({ locks: state.locks, lockedValues: state.lockedValues, options: state.options });

  // ---- opções que dependem de outro campo

  function fillSelect(name, options, keepValue = true) {
    const el = select(name);
    const previous = el.value;
    el.innerHTML = options;
    if (keepValue && [...el.options].some((o) => o.value === previous)) el.value = previous;
  }

  function refreshSubtypes() {
    const species = SPECIES[select('race').value];
    const subtypes = species?.subtypes ?? [];
    $('#subtype-container').hidden = subtypes.length === 0;
    fillSelect('subtype', randomOption + subtypes.map((s) => option(s.name, s.name)).join(''));
  }

  function refreshTraits() {
    const traits = SPECIES[select('race').value]?.traits ?? [];
    $('#traits-container').hidden = traits.length === 0;
    for (let i = 0; i < TRAIT_SLOTS; i++) {
      const trait = traits[i];
      $(`#trait-${i}-container`).hidden = !trait;
      $(`#trait-${i}-label`).textContent = `${trait?.name ?? 'Característica'}:`;
      const labels = trait ? trait.options.map((o) => traitLabel(trait, o)) : [];
      fillSelect(`trait-${i}`, randomOption + [...new Set(labels)].map((l) => option(l, capitalize(l))).join(''));
    }
  }

  function refreshOrigins() {
    fillSelect('origin', randomOption + originOptions(state.options.organizations));
    refreshOrganization();
  }

  function refreshOrganization() {
    const origin = select('origin').value;
    $('#organization-container').hidden =
      !state.options.organizations || !(origin === ORGANIZATION_ORIGIN || origin === RANDOM);
  }

  function refreshArchetypes() {
    const classData = CLASSES[select('class').value];
    fillSelect('archetype', randomOption + (classData?.archetypes ?? []).map((a) => option(a.name, a.name)).join(''));
  }

  function refreshDevotions() {
    const classId = select('class').value;
    const { required, options } = devotionRules(classId, select('archetype').value);
    fillSelect(
      'devotion',
      randomOption + (required ? '' : option(NONE, 'Sem devoções')) + options.map((a) => option(a.id, arconteLabel(a, classId))).join('')
    );
  }

  function refreshAttributeMarks() {
    const preferred = preferredAttributes(select('class').value, select('archetype').value);
    const primary = select('primary-attribute');
    const secondary = select('secondary-attribute');
    for (const el of [primary, secondary]) {
      const other = el === primary ? secondary.value : primary.value;
      for (const opt of el.options) {
        const attr = ATTRIBUTES[opt.value];
        if (!attr) continue;
        const isPreferred = preferred.includes(opt.value);
        opt.textContent = isPreferred ? `${attr.abbrev} ✦` : attr.abbrev;
        opt.classList.toggle('preferred-attr', isPreferred);
        opt.disabled = opt.value === other;
      }
    }
  }

  function refreshDependents() {
    refreshOrigins();
    refreshSubtypes();
    refreshTraits();
    refreshArchetypes();
    applyLocks();
    refreshDevotions();
    applyLocks();
    refreshAttributeMarks();
  }

  // ---- travas

  function applyLocks() {
    for (const name of Object.keys(FIELDS)) {
      const el = select(name);
      let locked = Boolean(state.locks[name]);
      if (locked) {
        const value = state.lockedValues[name];
        if ([...el.options].some((o) => o.value === value)) {
          el.value = value;
        } else {
          // O valor travado não existe mais (ex.: arquétipo de outra classe): destrava.
          locked = false;
          delete state.locks[name];
          delete state.lockedValues[name];
          saveSettings();
        }
      }
      el.disabled = locked;
      el.classList.toggle('locked', locked);
      const button = root.querySelector(`[data-field="${name}"]`);
      button.innerHTML = locked ? ico('cadeado') : ico('cadeado-aberto');
      button.classList.toggle('locked', locked);
    }
  }

  function toggleLock(name) {
    if (state.locks[name]) {
      delete state.locks[name];
      delete state.lockedValues[name];
    } else {
      state.locks[name] = true;
      state.lockedValues[name] = select(name).value;
    }
    applyLocks();
    saveSettings();
  }

  // ---- ações

  function show(character) {
    current = character;
    output.innerHTML = cardHTML(character);
  }

  function generate() {
    const choices = {};
    for (const [name, choice] of Object.entries(FIELDS)) choices[choice] = select(name).value;
    choices.speciesMode = state.options.speciesTable ? SPECIES_TABLE : 'igual';
    choices.useOrganizations = state.options.organizations;
    choices.details = state.options.details;
    const character = generateAdventurer(choices);
    show(character);
    for (const warning of character.warnings ?? []) toast(warning, 'warning');
  }

  // Rola só os Detalhes do Aventureiro de novo (no modo escolhido; em "Sem detalhes", usa o básico).
  function rerollDetails() {
    if (!current) return;
    const mode = state.options.details === 'none' ? 'basico' : state.options.details;
    const details = generateDetails(
      { complication: current.complication, origin: current.originBase ?? current.origin, devotionId: current.devotion?.id },
      mode
    );
    show({ ...current, details });
  }

  function save() {
    if (!current) return toast('Nenhum personagem para salvar!', 'warning');
    renderHistory(history.add({ ...current, savedAt: new Date().toISOString() }));
    toast('Personagem salvo no histórico!', 'success');
  }

  function load(index) {
    const character = history.list()[index];
    if (!character) return;
    show(character);
    const values = {
      race: character.race.id,
      class: character.class.id,
      origin: character.originBase ?? character.origin,
      organization: character.organization?.id,
      'organization-status': character.organization?.status,
      complication: character.complication,
      'primary-attribute': character.focus?.[0],
      'secondary-attribute': character.focus?.[1] || NONE,
      devotion: character.devotion?.id || NONE
    };
    for (const [name, value] of Object.entries(values)) if (value && !state.locks[name]) select(name).value = value;
    refreshDependents();
    if (!state.locks.subtype && character.race.subtype) select('subtype').value = character.race.subtype;
    const traits = SPECIES[character.race.id]?.traits ?? [];
    (character.traits ?? []).forEach((t, i) => {
      const option = traits[i]?.options.find((o) => o.value === (t.base ?? t.value));
      if (option && !state.locks[`trait-${i}`]) select(`trait-${i}`).value = traitLabel(traits[i], option);
    });
    if (!state.locks.archetype && character.class.archetype) select('archetype').value = character.class.archetype;
    refreshDevotions();
    refreshAttributeMarks();
    toast('Personagem carregado!', 'success');
  }

  function clearAll() {
    if (!confirm('Tem certeza que deseja limpar todos os dados? Isso removerá o histórico e as travas.')) return;
    state = { locks: {}, lockedValues: {}, options: { ...DEFAULT_OPTIONS } };
    settings.clear();
    history.clear();
    renderHistory([]);
    $('#option-species-table').checked = state.options.speciesTable;
    $('#option-organizations').checked = state.options.organizations;
    $('#details-mode').value = state.options.details;
    refreshOrigins();
    applyLocks();
    toast('Todos os dados foram limpos!', 'success');
  }

  function toggleControls() {
    const controls = $('.generator-controls');
    const open = controls.classList.toggle('show');
    $('.toggle-controls-btn .icon').textContent = open ? '▲' : '▼';
    $('.toggle-controls-btn .text').textContent = open ? 'Esconder opções' : 'Mostrar opções';
  }

  function renderHistory(entries = history.list()) {
    $('[data-role="history"]').innerHTML = historyHTML(entries);
  }

  // ---- eventos (um só ouvinte por tipo, preso ao gerador)

  root.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target || !root.contains(target)) return;

    if (target.dataset.field) return toggleLock(target.dataset.field);
    if (target.dataset.export) {
      target.closest('.export-dropdown').hidden = true;
      return exportCharacter(target.dataset.export, current, $('#character-sheet'));
    }

    switch (target.dataset.action) {
      case 'generate': return generate();
      case 'save': return save();
      case 'clear': return clearAll();
      case 'toggle-controls': return toggleControls();
      case 'load': return load(Number(target.dataset.index));
      case 'copy': return copyText(fullText(current));
      case 'reroll-details': return rerollDetails();
      case 'export-menu': {
        const menu = target.nextElementSibling;
        menu.hidden = !menu.hidden;
      }
    }
  });

  root.addEventListener('change', (event) => {
    if (event.target.id === 'details-mode') {
      state.options.details = event.target.value;
      return saveSettings();
    }
    if (event.target.id === 'option-species-table' || event.target.id === 'option-organizations') {
      state.options.speciesTable = $('#option-species-table').checked;
      state.options.organizations = $('#option-organizations').checked;
      saveSettings();
      refreshOrigins();
      return applyLocks();
    }
    const name = event.target.id?.replace(/-select$/, '');
    if (name === 'origin') refreshOrganization();
    if (name === 'race') {
      refreshSubtypes();
      refreshTraits();
    }
    if (name === 'class') {
      refreshArchetypes();
      applyLocks();
    }
    if (name === 'class' || name === 'archetype') refreshDevotions();
    if (['class', 'archetype', 'primary-attribute', 'secondary-attribute'].includes(name)) refreshAttributeMarks();
    if (name === 'race' || name === 'class') applyLocks();
  });

  bindShortcuts(root, { generate, save });

  // ---- estado inicial: aplica as travas salvas na ordem certa (classe antes do arquétipo etc.)
  for (const name of ['race', 'class']) {
    if (state.locks[name]) select(name).value = state.lockedValues[name];
  }
  $('#option-species-table').checked = state.options.speciesTable;
  $('#option-organizations').checked = state.options.organizations;
  $('#details-mode').value = state.options.details;
  refreshDependents();
  renderHistory();
  toggleControls(); // controles começam abertos, como antes
}
