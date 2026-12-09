// Exportar a ficha do personagem: PDF (pela janela de impressão), imagem PNG e JSON.

import { toast } from './avisos.js';
import { ico, icoUrl } from './icones.js';
import { escapeHtml } from './texto.js';

const FONTE = (arquivo) => new URL(`../../fonts/${arquivo}`, import.meta.url).href;
const HTML_TO_IMAGE = new URL('../../../vendor/html-to-image.min.js', import.meta.url);

function loadScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Não foi possível carregar ${url}`));
    document.head.appendChild(script);
  });
}

function download(href, filename) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.click();
}

// opcoes.css: estilos a mais para a ficha; opcoes.origem: nome do gerador no rodapé;
// opcoes.titulo: título da janela de impressão.
export function exportPDF(character, element, opcoes = {}) {
  if (!element) return;

  // Clonar o elemento para manipulação
  const clone = element.cloneNode(true);

  // Remover elementos interativos
  const elementsToRemove = clone.querySelectorAll(
    '.character-actions, .export-menu, button, .lock-btn, .attribute-lock-btn, .toggle-controls-btn'
  );
  elementsToRemove.forEach(el => el.remove());

  // Os links da Wiki viram texto simples no PDF
  clone.querySelectorAll('a').forEach((a) => a.replaceWith(...a.childNodes));

  // Aplicar classes para impressão
  clone.classList.add('pdf-export', 'theme-light', 'force-desktop-layout');

  // Criar HTML otimizado para PDF
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${escapeHtml(opcoes.titulo ?? `${character.race?.name} ${character.class?.name} - Ficha Myra T20`)}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap');
        @font-face { font-family: "Ventura Pulp DM"; src: url("${FONTE('Ventura_Pulp_DM/VenturaPulpDM-Regular.woff2')}") format("woff2"); }
        @font-face { font-family: "DM Serif Display"; src: url("${FONTE('DM_Serif_Display/DMSerifDisplay-Regular.ttf')}") format("truetype"); }
        @font-face { font-family: "IBM Plex Serif"; font-style: italic; src: url("${FONTE('IBM_Plex_Serif/IBMPlexSerif-Italic.ttf')}") format("truetype"); }
        @font-face { font-family: "IBM Plex Serif"; font-style: normal; src: url("${FONTE('IBM_Plex_Serif/IBMPlexSerif-Regular.ttf')}") format("truetype"); }

        /* Sempre o layout do modo claro, sem preenchimento de fundo (economiza tinta) */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { background: transparent; }
        body { font-family: 'Open Sans', sans-serif; font-size: 10.5pt; line-height: 1.5; color: #1f1a17; padding: 15mm; }
        a { color: inherit; text-decoration: none; }

        .character-card {
          background: transparent;
          border: 1px solid #dcd3c2;
          border-top: 5px solid #ff6e42;
          border-radius: 6px;
          overflow: hidden;
          -webkit-print-color-adjust: exact; print-color-adjust: exact;
        }
        .character-card-header {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 16px;
          padding: 18px 22px 6px;
        }
        .character-card-header h3 {
          font-family: "Ventura Pulp DM", "DM Serif Display", serif; font-weight: 400; font-size: 26pt; line-height: 1.1; color: #1f1a17;
        }
        .character-card-header h3 span { border-bottom: 2px dotted #ff6e42; }
        .character-class {
          padding: 6px 12px; border-radius: 6px; border: 2px solid #303f9f;
          background: #303f9f; color: #fff; font-weight: 700; font-size: 12pt;
          -webkit-print-color-adjust: exact; print-color-adjust: exact;
        }
        .character-description { padding: 8px 22px 14px; }
        .character-description > strong { display: none; }
        .description-text {
          margin: 4px 0 0; padding: 2px 0 2px 14px; border-left: 3px solid #ff6e42;
          font-family: 'IBM Plex Serif', serif; font-style: italic; font-size: 12pt; line-height: 1.65; color: #1f1a17;
        }
        .description-text p { margin: 0; }
        .character-card-body { margin: 0 22px; padding: 14px 0 6px; border-top: 1px solid #dcd3c2; }
        .two-column-layout { display: flex; gap: 32px; }
        .column { flex: 1; min-width: 0; }
        .character-field { margin: 0 0 12px; padding: 0 0 9px; border-bottom: 1px dotted #dcd3c2; break-inside: avoid; }
        .character-field:last-child { border-bottom: 0; }
        .field-label {
          display: block; margin: 0 0 3px; color: #6b6259;
          font-size: 8pt; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
        }
        .field-value { font-size: 10.5pt; color: #1f1a17; }
        .field-value ul { list-style: none; margin: 4px 0 0; padding: 0; }
        .field-value li { display: flex; gap: 8px; padding: 4px 0; border-bottom: 1px dotted #dcd3c2; font-size: 10.5pt; }
        .field-value li:last-child { border-bottom: 0; }
        .equipment-list li::before, .inventory-list li::before {
          content: ""; flex: none; width: 10pt; height: 10pt; margin-top: 2pt; background: #303f9f;
          -webkit-mask: var(--ico) center / contain no-repeat; mask: var(--ico) center / contain no-repeat;
        }
        .equipment-list li::before { --ico: ${icoUrl('espada')}; }
        .inventory-list li::before { --ico: ${icoUrl('saco')}; }
        svg.myra-ico { vertical-align: -.2em; }
        .money-breakdown strong { font-family: "Ventura Pulp DM", "DM Serif Display", serif; font-weight: 400; font-size: 14pt; color: #b8860b; }
        .money-breakdown div + div { color: #6b6259; font-size: 9pt; }
        .character-card-footer { display: none; }
        .character-details { margin: 0 22px; padding: 10px 0 0; border-top: 1px solid #dcd3c2; }
        .details-title { display: block; font-family: "Ventura Pulp DM", "DM Serif Display", serif; font-weight: 400; font-size: 14pt; color: #303f9f; }
        .character-details .character-card-body { margin: 0; border-top: 0; padding-top: 6px; }
        .detail-phrase { display: block; font-family: 'IBM Plex Serif', serif; font-style: italic; font-size: 9.5pt; color: #6b6259; }
        .detail-note { font-size: 9pt; color: #ff6e42; }

        .character-id { margin-top: 10px; color: #6b6259; font-size: 8pt; text-align: center; }

        /* Quebras de página: nunca separar um título do que vem logo depois,
           nem cortar um campo ou um cartão no meio. */
        h1, h2, h3, h4, .field-label, .details-title { break-after: avoid; page-break-after: avoid; }
        .character-card-header, .character-description, .character-field, li { break-inside: avoid; page-break-inside: avoid; }
        .character-card { overflow: visible; }

        ${opcoes.css ?? ''}

        @media print {
          body { padding: 0; }
          @page { size: A4; margin: 15mm; }
        }
      </style>
    </head>
    <body>
      ${clone.outerHTML}
      <div class="character-id">
        ID: ${escapeHtml(character.id)} · Gerado em ${new Date().toLocaleDateString('pt-BR')} · Myra, ${escapeHtml(opcoes.origem ?? 'Gerador de Aventureiros')}
      </div>
    </body>
    </html>
  `;

  // Abrir nova janela para impressão
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    toast('Por favor, permita pop-ups para gerar o PDF.', "warning");
    return;
  }

  printWindow.document.write(htmlContent);
  printWindow.document.close();

  // Esperar o conteúdo carregar e então imprimir
  printWindow.onload = function() {
    // Pequeno delay para garantir que as fontes carreguem
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
      // Fechar após impressão (opcional)
      // printWindow.close();
    }, 500);
  };
}

// A imagem é sempre montada numa moldura fixa, com o layout de computador,
// fora da tela: o resultado é o mesmo no celular, no tablet ou no computador.
const LARGURA_IMAGEM = 1080;
const MARGEM_IMAGEM = 36;

function molduraDaImagem(element) {
  const moldura = document.createElement('div');
  moldura.className = 'md-typeset mesa-exportar';
  moldura.setAttribute('aria-hidden', 'true');
  moldura.style.cssText = `position:fixed;left:-20000px;top:0;width:${LARGURA_IMAGEM}px;padding:${MARGEM_IMAGEM}px;box-sizing:border-box;`;
  const mesa = document.createElement('div');
  mesa.className = 'myra-generator myra-mesa';
  const clone = element.cloneNode(true);
  clone.removeAttribute('id');
  clone.querySelectorAll('.character-buttons, .export-menu, button').forEach((el) => el.remove());
  clone.querySelectorAll('a').forEach((a) => {
    const span = document.createElement('span');
    span.className = 'mesa-exportar__link';
    span.append(...a.childNodes);
    a.replaceWith(span);
  });
  mesa.append(clone);
  moldura.append(mesa);
  document.body.append(moldura);
  return moldura;
}

// Fontes da ficha embutidas na imagem (Ventura Pulp DM no nome, IBM Plex Serif na descrição).
let fontesCSS;
async function fontesDaImagem() {
  if (fontesCSS !== undefined) return fontesCSS;
  const fontes = [
    ['Ventura Pulp DM', 'normal', 'Ventura_Pulp_DM/VenturaPulpDM-Regular.woff2'],
    ['DM Serif Display', 'normal', 'DM_Serif_Display/DMSerifDisplay-Regular.ttf'],
    ['IBM Plex Serif', 'italic', 'IBM_Plex_Serif/IBMPlexSerif-Italic.ttf'],
    ['IBM Plex Serif', 'normal', 'IBM_Plex_Serif/IBMPlexSerif-Regular.ttf']
  ];
  try {
    const regras = await Promise.all(fontes.map(async ([familia, estilo, arquivo]) => {
      const blob = await (await fetch(FONTE(arquivo))).blob();
      const dados = await new Promise((resolve) => {
        const leitor = new FileReader();
        leitor.onload = () => resolve(leitor.result);
        leitor.readAsDataURL(blob);
      });
      return `@font-face{font-family:"${familia}";font-style:${estilo};src:url(${dados}) format("${arquivo.endsWith('.woff2') ? 'woff2' : 'truetype'}");}`;
    }));
    fontesCSS = regras.join('');
  } catch (error) {
    fontesCSS = '';
  }
  return fontesCSS;
}

export async function exportPNG(character, element) {
  let moldura;
  try {
    if (!window.htmlToImage) await loadScript(HTML_TO_IMAGE);
    moldura = molduraDaImagem(element);
    if (document.fonts?.ready) await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 80)));
    const fundo = getComputedStyle(document.body).backgroundColor || '#fff';
    const dataUrl = await window.htmlToImage.toPng(moldura, {
      pixelRatio: 2,
      width: LARGURA_IMAGEM,
      height: moldura.offsetHeight,
      backgroundColor: fundo,
      style: { position: 'static', left: '0', top: '0' },
      fontEmbedCSS: await fontesDaImagem()
    });
    download(dataUrl, `${character.id}.png`);
  } catch (error) {
    console.error('Erro ao gerar a imagem:', error);
    toast('Erro ao gerar a imagem.', 'warning');
  } finally {
    moldura?.remove();
  }
}

export function exportJSON(character) {
  const blob = new Blob([JSON.stringify(character, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  download(url, `${character.id}.json`);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportCharacter(type, character, element, opcoes) {
  if (type === 'pdf') exportPDF(character, element, opcoes);
  if (type === 'png') exportPNG(character, element);
  if (type === 'json') exportJSON(character);
}

// Botão "Exportar" (PDF, imagem e JSON), o mesmo da ficha de aventureiro.
export const MENU_EXPORTAR = `
            <div class="export-menu">
              <button type="button" class="btn btn-small" data-action="export-menu">${ico('exportar')} Exportar</button>
              <div class="export-dropdown" hidden>
                <button type="button" data-export="pdf">${ico('pagina')} PDF</button>
                <button type="button" data-export="png">${ico('imagem')} Imagem</button>
                <button type="button" data-export="json">${ico('dados-json')} JSON</button>
              </div>
            </div>`;

// Trata um clique no menu. `obter()` devolve { dados, elemento, opcoes } do resultado atual.
// Devolve true quando o clique era do menu.
export function cliqueExportar(botao, obter) {
  if (botao.dataset.action === 'export-menu') {
    const menu = botao.nextElementSibling;
    menu.hidden = !menu.hidden;
    return true;
  }
  if (!botao.dataset.export) return false;
  botao.closest('.export-dropdown').hidden = true;
  const atual = obter();
  if (atual?.dados) exportCharacter(botao.dataset.export, atual.dados, atual.elemento, atual.opcoes);
  return true;
}
