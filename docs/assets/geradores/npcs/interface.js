// Tela do Gerador de NPCs. As regras ficam em npcs/gerador.js.

import { CLASSES } from '../dados/classes.js';
import { ico } from '../nucleo/icones.js';
import { AGES, DETAIL_WIKI, FAMILY } from '../dados/caracteristicas.js';
import { SPECIES } from '../dados/especies.js';
import { DEFAULT_LEVEL, LEVELS } from '../dados/npcs.js';
import { ORGANIZATIONS } from '../dados/personagem.js';
import { BRANCHES, NPC_TIERS, PROFESSION_WIKI } from '../dados/profissoes.js';
import { createHistory, createStore } from '../nucleo/armazenamento.js';
import { copyText, toast } from '../nucleo/avisos.js';
import { MENU_EXPORTAR, cliqueExportar } from '../nucleo/exportar.js';
import { bindShortcuts } from '../nucleo/teclado.js';
import { escapeHtml as e } from '../nucleo/texto.js';
import { wikiUrl } from '../nucleo/wiki.js';
import { COMMON_ONLY, NONE, RANDOM, describeNpc, levelById, generateNpc, rollRumors } from './gerador.js';

const DEFAULTS = {
  level: DEFAULT_LEVEL, naval: true, branch: RANDOM, family: RANDOM, age: RANDOM,
  tier: RANDOM, species: RANDOM, career: true, personality: true,
  details: 'basico', rumors: RANDOM, organization: RANDOM
};
const DETAIL_LABELS = [
  ['none', 'Sem detalhes'],
  ['basico', 'Básico: porte e objetivo'],
  ['avancado', 'Avançado: aparência, história, fé e mais']
];
const RUMORS_WIKI = 'biblioteca/tabelas/aventuras/boatos.md';
const settings = createStore('myraNpcGenerator', DEFAULTS);
const history = createHistory('myraNpcHistory');

// Estilo dos boatos e detalhes no PDF (a janela de impressão não carrega o CSS da Wiki).
const CSS_PDF = `
  .npc-dica { color: #6b6259; font-size: 9pt; }
  .details-list { list-style: none; margin-top: 4px; }
  .details-list li { padding: 3px 0; border-bottom: 1px dotted #dcd3c2; font-size: 10pt; }
  .details-list li:last-child { border-bottom: 0; }
  .details-body { margin: 0; }
`;

const option = (value, label) => `<option value="${e(value)}">${e(label)}</option>`;
const link = (path, label) => {
  const url = wikiUrl(path);
  return url ? `<a href="${url}">${e(label)}</a>` : e(label);
};
const checkbox = (id, label) =>
  `<div class="control-row"><label class="checkbox-label"><input type="checkbox" id="${id}"> ${label}</label></div>`;
const select = (id, options) => `<div class="control-row"><select id="${id}" class="form-select">${options}</select></div>`;
const shortAge = (age) => age.split(',')[0];

function layoutHTML() {
  const species = Object.values(SPECIES).sort((a, b) => a.name.localeCompare(b.name, 'pt'));
  return `
    <div class="generator-layout">
    <div class="action-buttons mesa-gerar">
      <button type="button" class="btn btn-primary" data-action="generate">${ico('dado')} Gerar NPC</button>
      <button type="button" class="toggle-controls-btn" data-action="toggle-controls">
        <span class="icon">▼</span><span class="text">Mostrar opções</span>
      </button>
    </div>
    <div class="generator-controls">
      <div class="controls-grid npc-controls">
        <div class="control-group">
          <h3>${ico('vila')} Local</h3>
          ${select('npc-level', LEVELS.map((l) => option(l.id, l.name)).join(''))}
          <span class="attribute-helper-text" data-role="level-phrase"></span>
          ${checkbox('npc-naval', 'Profissões navais (cidade com mar ou rio)')}
        </div>
        <div class="control-group">
          <h3>${ico('ferramentas')} Profissão</h3>
          ${select('npc-branch', option(RANDOM, 'Ramo aleatório') + BRANCHES.map((b) => option(b.id, b.name)).join(''))}
          ${select('npc-family', option(RANDOM, 'Família aleatória') + FAMILY.map((f) => option(f.name, `Família ${f.name.toLowerCase()}`)).join(''))}
          <span class="attribute-helper-text">Com a família escolhida, o ramo sai da tabela Classe Social e Profissão.</span>
        </div>
        <div class="control-group">
          <h3>${ico('pessoa')} Personagem</h3>
          ${select('npc-age', option(RANDOM, 'Idade aleatória') + AGES.map((a) => option(a.name, shortAge(a.name))).join(''))}
          ${select('npc-species', option(RANDOM, 'Espécie pela tabela') + species.map((s) => option(s.id, s.name)).join(''))}
          ${select('npc-tier', option(RANDOM, 'Patamar aleatório') + option(COMMON_ONLY, 'Só gente comum') + NPC_TIERS.slice(1).map((t) => option(t.name, t.name)).join(''))}
          <span class="attribute-helper-text">Quem passa de Comum ganha uma classe de aventureiro. Quanto mais alto, mais raro.</span>
        </div>
        <div class="control-group">
          <h3>${ico('pergaminho')} Detalhes</h3>
          ${select('npc-details', DETAIL_LABELS.map(([v, l]) => option(v, l)).join(''))}
          ${select('npc-rumors', option(RANDOM, 'Boatos: nenhum a três') + option('0', 'Nenhum boato') + [1, 2, 3].map((n) => option(n, n === 1 ? '1 boato' : `${n} boatos`)).join(''))}
          ${select('npc-organization', option(RANDOM, 'Organização pela profissão') + option(NONE, 'Sem organização') + ORGANIZATIONS.map((o) => option(o.id, o.name)).join(''))}
          <span class="attribute-helper-text">Mercadores tendem à Guilda do Caixeiro Viajante, mensageiros à Ordem Postal, cavaleiros e magos à Ordem de Athar...</span>
          ${checkbox('npc-career', 'Sortear o tempo de ofício')}
          ${checkbox('npc-personality', 'Sortear personalidade e descritores')}
        </div>
      </div>
    </div>
    <div class="action-buttons mesa-guardar">
      <button type="button" class="btn btn-secondary" data-action="save">${ico('salvar')} Salvar</button>
    </div>
    <div class="output-content" data-role="output">
      <p class="placeholder">Clique em "Gerar NPC" para começar!</p>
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

function field(label, value) {
  return `<div class="character-field"><span class="field-label">${label}</span><div class="field-value">${value}</div></div>`;
}
const hint = (text) => `<span class="npc-dica">${text}</span>`;

function resultHTML(npc) {
  const level = levelById(npc.level);
  const classData = npc.class && CLASSES[npc.class.id];
  const left = [
    field(
      `${ico('ferramentas')} Profissão`,
      `<strong>${e(npc.profession.name)}</strong>: ${e(npc.profession.phrase)}. ${hint(`Ramo ${link(npc.branch.wiki, npc.branch.name)}`)}` +
        (npc.profession.changedFrom ? `<br>${hint(`Saiu ${e(npc.profession.changedFrom)}, que não combina com a idade.`)}` : '')
    ),
    npc.career &&
      field(
        `${ico('ampulheta')} Tempo de ofício`,
        `<strong>${link(PROFESSION_WIKI.tempo, npc.career.name)}</strong> ${hint(`(${e(npc.career.dice)}: ${npc.career.roll})`)}` +
          (npc.previous
            ? `: antes, era <strong>${e(npc.previous.name.toLowerCase())}</strong> (${e(npc.previous.phrase.toLowerCase())}).`
            : `: ${e(npc.career.phrase)}.`)
      ),
    field(
      `${ico('patamar')} Patamar`,
      npc.class
        ? `<strong>${link(PROFESSION_WIKI.patamar, npc.tier)}</strong>: ${link(classData?.wiki, `${npc.class.name} ${npc.class.archetype}`)}` +
            (npc.class.matched ? '' : ` ${hint('(classe sorteada)')}`)
        : `<strong>${link(PROFESSION_WIKI.patamar, npc.tier)}</strong>: gente comum, sem classe de aventureiro.`
    )
  ];
  const right = [
    field(`${ico('especie')} Espécie`, link(npc.species.wiki, `${npc.species.name}${npc.species.subtype ? ` ${npc.species.subtype}` : ''}`)),
    field(`${ico('ampulheta')} Idade`, link(DETAIL_WIKI.idade, npc.age)),
    field(`${ico('casa')} Família`, `${link(PROFESSION_WIKI.classe, npc.family)} ${hint(`(local ${e(level.name.toLowerCase())})`)}`),
    npc.personality &&
      field(`${ico('mascaras')} Personalidade`, `<strong>${link(DETAIL_WIKI.personalidade, npc.personality.name)}</strong>: ${e(npc.personality.phrase)}`),
    npc.descriptors?.length && field(`${ico('etiqueta')} Descritores`, link(DETAIL_WIKI.descritores, npc.descriptors.join(', '))),
    npc.organization &&
      field(`${ico('organizacao')} Organização`, `${e(npc.organization.label.replace(npc.organization.name, ''))}${link(npc.organization.wiki, npc.organization.name)}` +
        (npc.organization.affinity ? '' : ` ${hint('(sem ligação com o ofício)')}`)),
    npc.devotion && field(`${ico('oracao')} Devoção`, link(npc.devotion.wiki, npc.devotion.name))
  ];
  const col = (items) => items.filter(Boolean).join('');

  return `
    <div class="character-card npc-card" data-export>
      <div class="character-card-header">
        <h3>${e(npc.profession.name)}</h3>
        <span class="character-class">${link(npc.branch.wiki, npc.branch.name)} • ${e(npc.tier)}</span>
      </div>
      <div class="character-description">
        <strong>${ico('pena')} Descrição</strong>
        <blockquote class="description-text"><p>${e(npc.description)}</p></blockquote>
      </div>
      <div class="character-card-body two-column-layout">
        <div class="column"><div class="column-content">${col(left)}</div></div>
        <div class="column"><div class="column-content">${col(right)}</div></div>
      </div>
      ${rumorsHTML(npc.rumors)}
      ${detailsHTML(npc.details)}
      <div class="character-card-footer">
        <div class="character-actions">
          <div class="character-buttons">
            <button type="button" class="btn btn-small" data-action="copy">${ico('copiar')} Copiar Descrição</button>
            <button type="button" class="btn btn-small" data-action="reroll-rumors" title="Rola só os boatos de novo">${ico('conversa')} Novos boatos</button>${MENU_EXPORTAR}
          </div>
          <small class="character-id">ID: ${e(npc.id)}</small>
        </div>
      </div>
    </div>`;
}

function rumorsHTML(rumors) {
  if (!rumors?.length) return '';
  return `
      <div class="character-details npc-boatos">
        <strong class="details-title">${ico('conversa')} ${link(RUMORS_WIKI, rumors.length === 1 ? 'Um boato que ele sabe' : `${rumors.length} boatos que ele sabe`)}</strong>
        <ul class="details-list">${rumors
          .map((r) => `<li>${e(r.text)} <em class="detail-note">(1d6: ${r.truthRoll}, ${e(r.truth.toLowerCase())})</em></li>`)
          .join('')}</ul>
      </div>`;
}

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
        <strong class="details-title">${ico('pergaminho')} Detalhes do NPC</strong>
        <div class="character-card-body two-column-layout details-body">
          <div class="column"><div class="column-content">${fields.slice(0, half).join('')}</div></div>
          <div class="column"><div class="column-content">${fields.slice(half).join('')}</div></div>
        </div>
      </div>`;
}

const fullText = (npc) => [npc.description, npc.details?.text].filter(Boolean).join('\n\n');

function historyHTML(entries) {
  if (!entries.length) return '<p class="empty-history">Nenhum NPC salvo ainda.</p>';
  return entries
    .slice(0, 10)
    .map(
      (entry, index) => `
      <div class="history-item">
        <div class="history-item-header">
          <strong>${e(entry.result.title || 'NPC')}</strong>
          <small>${new Date(entry.timestamp).toLocaleDateString('pt-BR')}</small>
        </div>
        <div class="history-item-body"><p>${e(entry.result.species?.name ?? '')} · ${e(shortAge(entry.result.age ?? ''))}</p></div>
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
    level: $('#npc-level'),
    naval: $('#npc-naval'),
    branch: $('#npc-branch'),
    family: $('#npc-family'),
    age: $('#npc-age'),
    species: $('#npc-species'),
    tier: $('#npc-tier'),
    career: $('#npc-career'),
    personality: $('#npc-personality'),
    details: $('#npc-details'),
    rumors: $('#npc-rumors'),
    organization: $('#npc-organization')
  };
  let current = null;

  const saved = { ...DEFAULTS, ...settings.load() };
  for (const [key, input] of Object.entries(inputs)) {
    if (input.type === 'checkbox') input.checked = Boolean(saved[key]);
    else {
      input.value = String(saved[key]);
      if (input.selectedIndex < 0) input.value = String(DEFAULTS[key]);
    }
  }

  const readOptions = () =>
    Object.fromEntries(Object.entries(inputs).map(([key, input]) => [key, input.type === 'checkbox' ? input.checked : input.value]));

  function sync() {
    $('[data-role="level-phrase"]').textContent = levelById(inputs.level.value).phrase + '.';
    const naval = inputs.branch.querySelector('option[value="mar"]');
    if (naval) naval.disabled = !inputs.naval.checked;
    if (!inputs.naval.checked && inputs.branch.value === 'mar') inputs.branch.value = RANDOM;
  }

  function show(npc) {
    current = npc;
    output.innerHTML = resultHTML(npc);
  }

  const generate = () => show(generateNpc(readOptions()));

  // PDF, imagem e JSON (o código de exportar usa o nome da ficha de aventureiro)
  const exportavel = () =>
    current && {
      dados: { ...current, id: `npc-${current.id}` },
      elemento: output.querySelector('[data-export]'),
      opcoes: { css: CSS_PDF, origem: 'Gerador de NPCs', titulo: `${current.title || current.profession?.name || 'NPC'} - Myra` }
    };

  function save() {
    if (!current) return toast('Nenhum NPC para salvar!', 'warning');
    renderHistory(history.add({ id: Date.now(), timestamp: new Date().toISOString(), result: current, title: current.title }));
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
      case 'copy': return current && copyText(fullText(current));
      case 'reroll-rumors': {
        if (!current) return;
        const count = inputs.rumors.value === RANDOM ? RANDOM : inputs.rumors.value;
        const npc = { ...current, rumors: rollRumors(count === RANDOM && !current.rumors.length ? 1 : count) };
        npc.description = describeNpc(npc);
        return show(npc);
      }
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

  Object.values(inputs).forEach((input) =>
    input.addEventListener('change', () => {
      sync();
      settings.save(readOptions());
    })
  );
  bindShortcuts(root, { generate, save });

  sync();
  renderHistory();
  toggleControls();
}
