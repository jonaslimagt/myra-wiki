// Tela do Gerador de Armas e Armaduras. As regras ficam em itens/gerador.js.

import { WEAPON_GROUPS } from '../dados/armaduras.js';
import { ico } from '../nucleo/icones.js';
import { escapeHtml as e } from '../nucleo/texto.js';
import { COMUM, NIVEIS, TIPOS, arsenalEmTexto, gerarArsenal } from './gerador.js';
import { checkbox, detalhesHTML, link, montar, option } from './comum.js';

const DEFAULTS = { tipo: 'qualquer', grupo: 'armas', nivel: 'random', quantidade: 1, revisar: true };

function controlesHTML() {
  return `
    <div class="control-group">
      <h3>${ico('espadas')} Peça</h3>
      <div class="control-row">
        <select id="gear-tipo" class="form-select">${TIPOS.map((t) => option(t.key, t.nome)).join('')}</select>
      </div>
      <div class="control-row" data-role="grupo">
        <select id="gear-grupo" class="form-select">${WEAPON_GROUPS.map((g) => option(g.key, g.nome)).join('')}</select>
      </div>
      <span class="attribute-helper-text">Arma ou proteção: metade das vezes uma arma, metade uma proteção (1d6 na Tabela Geral de Armaduras).</span>
    </div>
    <div class="control-group">
      <h3>${ico('patamar')} Patamar</h3>
      <div class="control-row">
        <select id="gear-nivel" class="form-select">
          ${option('random', 'Aleatório (Iniciante a Lenda)')}
          ${NIVEIS.map((n) => option(n, n === COMUM ? 'Comum (só a peça)' : n)).join('')}
        </select>
      </div>
      <span class="attribute-helper-text">Iniciante: Feitura ou Propriedade. Veterano: as duas. Campeão: mais um Encanto. Lenda: dois Encantos.</span>
    </div>
    <div class="control-group">
      <h3>${ico('engrenagem')} Opções</h3>
      <div class="control-row">
        <select id="gear-quantidade" class="form-select">
          ${[1, 2, 3, 4, 5, 6].map((n) => option(n, n === 1 ? '1 peça' : `${n} peças`)).join('')}
        </select>
      </div>
      ${checkbox('gear-revisar', 'Incluir propriedades ainda em revisão (*)')}
      <span class="attribute-helper-text">Trave com o cadeado as peças que gostou e gere de novo: só as outras mudam.</span>
    </div>`;
}

// A etiqueta do cartão: a da peça, se for uma só (ou todas iguais); senão, quantas há de cada.
const etiquetaDe = (p) => p.etiqueta || { nome: p.tipo, wiki: p.tabela.wiki };

function etiquetaHTML(itens) {
  const primeira = etiquetaDe(itens[0]);
  if (itens.every((p) => etiquetaDe(p).nome === primeira.nome)) return link(primeira.wiki, primeira.nome);
  const armas = itens.filter((p) => p.categoria === 'arma').length;
  const conta = (n, um, varios) => (n ? [`${n} ${n === 1 ? um : varios}`] : []);
  return e([...conta(armas, 'arma', 'armas'), ...conta(itens.length - armas, 'proteção', 'proteções')].join(' e '));
}

function pecaHTML(p) {
  const nivel = p.nivel !== COMUM ? ` · ${e(p.nivel)}` : '';
  return `
    <div class="itens-peca__cabeca">
      <span class="itens-peca__nome">${link(p.tabela.wiki, p.nome)}${p.revisar ? ' <span class="itens-revisar" title="Ainda será revisada">*</span>' : ''}</span>
      <span class="itens-peca__tipo">${e(p.tipo)}${nivel}${p.rolagem ? ` · ${e(p.rolagem)}` : ''}</span>
    </div>
    ${p.resumo ? `<p class="itens-peca__resumo">${e(p.resumo)}</p>` : ''}
    ${detalhesHTML(p.detalhes)}`;
}

export function mount(root) {
  montar(root, {
    id: 'arsenal',
    titulo: 'Gerador de Armas e Armaduras',
    botao: 'Gerar Peça',
    vazio: 'Nenhuma peça para salvar!',
    placeholder: 'Clique em "Gerar Peça" para começar!',
    storeKey: 'myraGearGenerator',
    historyKey: 'myraGearHistory',
    defaults: DEFAULTS,
    controlesHTML,
    pecaHTML,
    lerOpcoes: ($) => ({
      tipo: $('#gear-tipo').value,
      grupo: $('#gear-grupo').value,
      nivel: $('#gear-nivel').value,
      quantidade: Number($('#gear-quantidade').value),
      revisar: $('#gear-revisar').checked
    }),
    aplicarOpcoes: ($, s) => {
      $('#gear-tipo').value = s.tipo;
      $('#gear-grupo').value = s.grupo;
      $('#gear-nivel').value = s.nivel;
      $('#gear-quantidade').value = String(s.quantidade);
      $('#gear-revisar').checked = s.revisar;
    },
    aoMudar: ($) => {
      const tipo = $('#gear-tipo').value;
      $('[data-role="grupo"]').hidden = !['arma', 'qualquer'].includes(tipo);
    },
    gerar: (opcoes, travadas) => gerarArsenal({ ...opcoes, travadas }),
    cabecalho: (r) => ({
      titulo: r.itens.length === 1 ? r.itens[0].nome : `Arsenal com ${r.itens.length} peças`,
      subtitulo: etiquetaHTML(r.itens)
    }),
    texto: arsenalEmTexto,
    resumoHistorico: (r) => r.itens.map((p) => p.nome).join(', ')
  });
}
