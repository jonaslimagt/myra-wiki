// Tela do Gerador de Aventuras: opções, ficha da aventura, histórico e exportação.
// As regras do sorteio ficam em aventuras/gerador.js.

import { ENREDOS, PATAMARES } from '../dados/aventuras.js';
import { ico } from '../nucleo/icones.js';
import { createHistory, createStore } from '../nucleo/armazenamento.js';
import { copyText, toast } from '../nucleo/avisos.js';
import { MENU_EXPORTAR, cliqueExportar } from '../nucleo/exportar.js';
import { bindPreviews } from '../nucleo/previa.js';
import { bindShortcuts } from '../nucleo/teclado.js';
import { escapeHtml as e } from '../nucleo/texto.js';
import { wikiUrl } from '../nucleo/wiki.js';
import {
  OPCOES_PADRAO,
  RANDOM,
  aventuraEmTexto,
  gerarAventura,
  nomePeca,
  rolarDeNovo,
  rotuloPeca
} from './gerador.js';

const settings = createStore('myraAdventureGenerator', { enredo: RANDOM, patamar: RANDOM, opcoes: OPCOES_PADRAO });
const history = createHistory('myraAdventureHistory');

const ICONES = { elenco: 'mascaras', ameacas: 'espadas', locais: 'mapa', objetos: 'caixa', eventos: 'raio' };
const OPCOES = [
  ['tracos', 'Traços dos locais (Uma camada a mais)'],
  ['detalhes', 'O que cada objeto é (armas notáveis, quinquilharias…)'],
  ['faccoes', 'Perfil de facção para guildas e lados de um conflito'],
  ['boato', 'Um boato para começar'],
  ['recompensa', 'Uma recompensa além do ouro']
];

// Estilo das peças no PDF (a janela de impressão não carrega o CSS da Wiki).
const CSS_PDF = `
  .aventura-pecas { margin: 0 22px; padding: 14px 0 10px; border-top: 1px solid #dcd3c2; }
  .aventura-pecas__titulo { margin: 0 0 10px; font-family: "Ventura Pulp DM", "DM Serif Display", serif; font-weight: 400; font-size: 15pt; }
  .aventura-pecas__grade { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .aventura-peca { padding: 8px 10px; border: 1px solid #dcd3c2; border-left: 3px solid #303f9f; border-radius: 5px; break-inside: avoid; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .aventura-peca--elenco { border-left-color: #ff6e42; } .aventura-peca--ameacas { border-left-color: #c62828; }
  .aventura-peca--locais { border-left-color: #2e7d32; } .aventura-peca--objetos { border-left-color: #b8860b; } .aventura-peca--eventos { border-left-color: #6a1b9a; }
  .aventura-peca__papel { color: #6b6259; font-size: 7.5pt; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
  .aventura-peca__papel small { display: block; text-transform: none; letter-spacing: 0; font-size: 8pt; }
  .aventura-peca__nome { margin-top: 3px; font-family: "Ventura Pulp DM", "DM Serif Display", serif; font-size: 13pt; }
  .aventura-peca__nome small { font-family: 'Open Sans', sans-serif; font-size: 7.5pt; color: #6b6259; margin-left: 6px; }
  .aventura-lado { font-family: 'Open Sans', sans-serif; font-size: 7.5pt; font-weight: 700; padding: 0 4px; border: 1px solid currentColor; border-radius: 3px; }
  .aventura-lado--favor { color: #2e7d32; } .aventura-lado--contra { color: #c62828; }
  .aventura-peca__exemplo { margin-top: 3px; font-family: 'IBM Plex Serif', serif; font-style: italic; font-size: 9pt; color: #6b6259; }
  .aventura-detalhes { list-style: none; margin-top: 4px; }
  .aventura-detalhes li { padding: 3px 0; border-top: 1px dotted #dcd3c2; font-size: 9pt; }
  .aventura-detalhe__rotulo { color: #6b6259; font-size: 7pt; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; margin-right: 3px; }
  .aventura-aviso { color: #c62828; }
  .aventura-boato { font-family: 'IBM Plex Serif', serif; font-style: italic; }
  .aventura-junto { color: #6b6259; font-size: 9pt; }
`;

const option = (value, label) => `<option value="${e(value)}">${e(label)}</option>`;
const link = (path, label) => {
  const url = wikiUrl(path);
  return url ? `<a href="${url}">${e(label)}</a>` : e(label);
};
// Texto com links: troca as palavras de `links` ([{texto, wiki}]) por links da Wiki.
const comLinks = (texto, links = []) =>
  links.reduce((html, l) => html.replace(e(l.texto), link(l.wiki, l.texto)), e(texto));
const minuscula = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : '');
const reroll = (parte, titulo) =>
  `<button type="button" class="aventura-rolar" data-reroll="${parte}" title="${e(titulo)}" aria-label="${e(titulo)}">${ico('dado')}</button>`;

function layoutHTML() {
  return `
    <div class="generator-layout">
      <div class="action-buttons mesa-gerar">
        <button type="button" class="btn btn-primary" data-action="generate">${ico('dado')} Gerar Aventura</button>
        <button type="button" class="toggle-controls-btn" data-action="toggle-controls">
          <span class="icon">▼</span><span class="text">Mostrar opções</span>
        </button>
      </div>
      <div class="generator-controls">
        <div class="controls-grid">
          <div class="control-group">
            <h3>${ico('pergaminho')} Enredo</h3>
            <div class="control-row">
              <select id="enredo-select" class="form-select">
                ${option(RANDOM, 'Enredo Aleatório')}
                ${ENREDOS.map((en) => option(en.n, `${en.n}. ${en.nome}`)).join('')}
              </select>
            </div>
            <span class="attribute-helper-text" data-role="enredo-ajuda"></span>
          </div>
          <div class="control-group">
            <h3>${ico('patamar')} Patamar</h3>
            <div class="control-row">
              <select id="patamar-select" class="form-select">
                ${option(RANDOM, 'Patamar Aleatório')}
                ${PATAMARES.map((p) => option(p, p)).join('')}
              </select>
            </div>
            <span class="attribute-helper-text">Escolhe os exemplos de cada peça e a força das armas notáveis.</span>
          </div>
          <div class="control-group">
            <h3>${ico('brilho')} Camadas extras</h3>
            ${OPCOES.map(([id, label]) => `
            <div class="control-row">
              <label class="checkbox-label"><input type="checkbox" data-opcao="${id}"> ${e(label)}</label>
            </div>`).join('')}
          </div>
        </div>
      </div>
      <div class="action-buttons mesa-guardar">
        <button type="button" class="btn btn-secondary" data-action="save">${ico('salvar')} Salvar</button>
        <button type="button" class="btn btn-danger" data-action="clear">${ico('lixeira')} Limpar</button>
      </div>
      <div class="output-content" data-role="output">
        <p class="placeholder">Clique em "Gerar Aventura" para começar!</p>
      </div>
    </div>
    <div class="myra-generator-history">
      <h2>${ico('pergaminho')} Histórico de Aventuras</h2>
      <div class="history-list" data-role="history"></div>
    </div>`;
}

function field(label, value, extra = '') {
  return `<div class="character-field"><span class="field-label">${label}${extra}</span><div class="field-value">${value}</div></div>`;
}

function detalhesHTML(detalhes) {
  return detalhes
    .map(
      (d) => `<li><span class="aventura-detalhe__rotulo">${e(d.rotulo)}</span> <strong>${comLinks(d.nome, d.links)}</strong>${
        d.resumo ? `: ${e(minuscula(d.resumo))}` : ''
      }</li>`
    )
    .join('');
}

function faccaoHTML(f) {
  return `<li><span class="aventura-detalhe__rotulo">${link(f.wiki, 'Facção')}</span> <strong>${e(f.tipo)} ${e(minuscula(f.traco.nome))}</strong>: ${e(minuscula(f.traco.resumo))}. Poder: ${e(minuscula(f.poder.nome))}. Problema: ${e(minuscula(f.crise.nome))}. Quer: ${e(minuscula(f.plano.nome))}.</li>`;
}

function pecaHTML(p, i) {
  const nome = p.segundo
    ? `${link(p.wiki, p.nome)} + ${link(p.segundo.wiki, p.segundo.nome)}`
    : link(p.wiki, p.nome);
  const lado = p.tabela === 'elenco'
    ? ` <span class="aventura-lado aventura-lado--${p.lado}">${p.lado === 'favor' ? 'A favor' : 'Contra'}</span>`
    : '';
  const exemplos = [p.exemplo, p.segundo?.exemplo].filter(Boolean).join('; ');
  const itens = [];
  if (p.motivacao) itens.push(`<li><span class="aventura-detalhe__rotulo">Motivação</span> ${e(p.motivacao)}</li>`);
  itens.push(detalhesHTML(p.detalhes));
  if (p.item) {
    const origem = p.item.origem ? ` <small>(${link(p.item.origem.wiki, p.item.origem.nome)})</small>` : '';
    itens.push(`<li><span class="aventura-detalhe__rotulo">${link(p.item.wiki, 'Peça')}</span> <strong>${comLinks(p.item.base, p.item.links)}</strong>${origem}</li>`);
    itens.push(detalhesHTML(p.item.detalhes));
  }
  if (p.faccao) itens.push(faccaoHTML(p.faccao));
  if (p.aviso) itens.push(`<li class="aventura-aviso">${ico('aviso')} ${e(p.aviso)}</li>`);
  if (p.segredo) itens.push(`<li class="aventura-aviso">${ico('segredo')} Não revele ao grupo.</li>`);

  return `
    <article class="aventura-peca aventura-peca--${p.tabela}">
      <header>
        <span class="aventura-peca__papel">${e(rotuloPeca(p))}${p.subpapel ? `<small>${e(p.subpapel)}</small>` : ''}</span>
        ${reroll(i, 'Rolar só esta peça de novo')}
      </header>
      <p class="aventura-peca__nome">${ico(ICONES[p.tabela])} ${nome}${lado}
        <small>${link(p.tabelaWiki, p.tabelaNome)}</small></p>
      ${exemplos ? `<p class="aventura-peca__exemplo">${e(exemplos)}</p>` : ''}
      ${itens.join('') ? `<ul class="aventura-detalhes">${itens.join('')}</ul>` : ''}
    </article>`;
}

// "Investigar no primeiro local. Desafio contra..." -> palavras do arco em destaque
const arcoHTML = (arco) => e(arco).replace(/\b(Investigar|Desafio|Clímax)\b/g, '<strong>$1</strong>');

function cardHTML(a) {
  const extras = [];
  if (a.boato) {
    extras.push(field(`${ico('caneca')} ${link(a.boato.wiki, 'Boato')}`, `<p class="aventura-boato">“${e(a.boato.texto)}”</p>`, reroll('boato', 'Outro boato')));
  }
  if (a.recompensa) {
    const r = a.recompensa;
    extras.push(field(
      `${ico('trofeu')} ${link(r.wiki, 'Recompensa')}`,
      `<strong>${e(r.recompensa.nome)}</strong>: ${e(minuscula(r.recompensa.resumo))}.<br><span class="aventura-junto">Vem junto: <strong>${e(r.junto.nome)}</strong>, ${e(minuscula(r.junto.resumo))}.</span>`,
      reroll('recompensa', 'Outra recompensa')
    ));
  }

  return `
    <div class="character-card aventura-card" id="adventure-sheet" data-export>
      <div class="character-card-header">
        <h3>${link(a.enredo.wiki, a.enredo.nome)}</h3>
        <span class="character-class">${e(a.patamar)}${a.variante ? ` • ${e(a.variante)}` : ''}</span>
      </div>
      <div class="character-description">
        <blockquote class="description-text"><p>${e(a.descricao)}</p></blockquote>
      </div>
      <div class="character-card-body two-column-layout">
        <div class="column"><div class="column-content">
          ${field(`${ico('alvo')} Objetivo`, e(a.enredo.objetivo.charAt(0).toUpperCase() + a.enredo.objetivo.slice(1)))}
          ${field(`${ico('gancho')} ${link(a.gancho.wiki, 'Gancho')}`, `<strong>${e(a.gancho.nome)}</strong>: ${e(minuscula(a.gancho.resumo))}.`, reroll('gancho', 'Outro gancho'))}
          ${field(`${ico('arco')} Arco`, arcoHTML(a.enredo.arco))}
        </div></div>
        <div class="column"><div class="column-content">
          ${extras.join('') || field(`${ico('brilho')} Extras`, 'Ligue o boato e a recompensa nas opções.')}
        </div></div>
      </div>
      <div class="aventura-pecas">
        <h4 class="aventura-pecas__titulo">Peças da aventura</h4>
        <div class="aventura-pecas__grade">${a.pecas.map(pecaHTML).join('')}</div>
      </div>
      <div class="character-card-footer">
        <div class="character-actions">
          <div class="character-buttons">
            <button type="button" class="btn btn-small" data-action="copy">${ico('copiar')} Copiar em Markdown</button>
            ${MENU_EXPORTAR}
          </div>
          <small class="character-id">ID: ${e(a.id)}</small>
        </div>
      </div>
    </div>`;
}

function historyHTML(entries) {
  if (!entries.length) return '<p class="empty-history">Nenhuma aventura salva ainda.</p>';
  return entries
    .map(
      (a, index) => `
      <div class="history-card">
        <div class="history-card-header">
          <strong>${e(a.enredo.nome)}</strong>
          <span class="history-class">${e(a.patamar)}</span>
        </div>
        <div class="history-card-body">
          <p><strong>Gancho:</strong> ${e(a.gancho.nome)}</p>
          <p>${e(a.pecas.slice(0, 3).map(nomePeca).join(' · '))}</p>
        </div>
        <div class="history-card-footer">
          <button type="button" class="load-history-btn" data-action="load" data-index="${index}">Carregar</button>
          <button type="button" class="btn-history-delete" data-action="delete" data-index="${index}" title="Remover">×</button>
          <small>${new Date(a.savedAt || a.criadaEm).toLocaleDateString('pt-BR')}</small>
        </div>
      </div>`
    )
    .join('');
}

export function mount(root) {
  root.innerHTML = layoutHTML();
  bindPreviews(root);

  const $ = (selector) => root.querySelector(selector);
  const output = $('[data-role="output"]');
  const state = settings.load();
  state.opcoes = { ...OPCOES_PADRAO, ...state.opcoes };
  let current = null;

  const saveSettings = () => settings.save(state);

  function refreshAjuda() {
    const enredo = ENREDOS.find((en) => String(en.n) === $('#enredo-select').value);
    $('[data-role="enredo-ajuda"]').innerHTML = enredo
      ? `${e(enredo.resumo)}. ${link(enredo.wiki, 'Ler o enredo')}`
      : 'Role 1d2 e 1d8 na tabela de Enredos, ou escolha um.';
  }

  function show(aventura) {
    current = aventura;
    output.innerHTML = cardHTML(aventura);
  }

  function generate() {
    show(gerarAventura({ enredo: state.enredo, patamar: state.patamar, opcoes: state.opcoes }));
  }

  function save() {
    if (!current) return toast('Nenhuma aventura para salvar!', 'warning');
    renderHistory(history.add({ ...current, savedAt: new Date().toISOString() }));
    toast('Aventura salva no histórico!', 'success');
  }

  function clearAll() {
    if (!confirm('Limpar o histórico de aventuras?')) return;
    history.clear();
    renderHistory([]);
    toast('Histórico limpo!', 'success');
  }

  function renderHistory(entries = history.list()) {
    $('[data-role="history"]').innerHTML = historyHTML(entries);
  }

  function toggleControls() {
    const open = $('.generator-controls').classList.toggle('show');
    $('.toggle-controls-btn .icon').textContent = open ? '▲' : '▼';
    $('.toggle-controls-btn .text').textContent = open ? 'Esconder opções' : 'Mostrar opções';
  }

  const exportavel = () =>
    current && {
      dados: current,
      elemento: $('#adventure-sheet'),
      opcoes: { css: CSS_PDF, origem: 'Gerador de Aventuras', titulo: `${current.enredo.nome} (${current.patamar}) - Myra` }
    };

  root.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target || !root.contains(target)) return;

    if (target.dataset.reroll !== undefined && current) {
      return show(rolarDeNovo(current, target.dataset.reroll));
    }
    if (cliqueExportar(target, exportavel)) return;

    switch (target.dataset.action) {
      case 'generate': return generate();
      case 'save': return save();
      case 'clear': return clearAll();
      case 'toggle-controls': return toggleControls();
      case 'copy': return current && copyText(aventuraEmTexto(current));
      case 'load': {
        const entry = history.list()[Number(target.dataset.index)];
        if (entry) show(entry);
        return;
      }
      case 'delete':
        renderHistory(history.remove(Number(target.dataset.index)));
        return toast('Removida do histórico!');
    }
  });

  root.addEventListener('change', (event) => {
    const el = event.target;
    if (el.id === 'enredo-select') {
      state.enredo = el.value;
      refreshAjuda();
    } else if (el.id === 'patamar-select') {
      state.patamar = el.value;
    } else if (el.dataset.opcao) {
      state.opcoes[el.dataset.opcao] = el.checked;
    } else {
      return;
    }
    saveSettings();
  });

  bindShortcuts(root, { generate, save });

  $('#enredo-select').value = [...$('#enredo-select').options].some((o) => o.value === String(state.enredo)) ? String(state.enredo) : RANDOM;
  $('#patamar-select').value = PATAMARES.includes(state.patamar) ? state.patamar : RANDOM;
  root.querySelectorAll('[data-opcao]').forEach((box) => { box.checked = Boolean(state.opcoes[box.dataset.opcao]); });
  refreshAjuda();
  renderHistory();
  toggleControls(); // controles começam abertos, como nos outros geradores
}
