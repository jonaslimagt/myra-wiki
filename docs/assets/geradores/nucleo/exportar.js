// Exportar a ficha do personagem: PDF (pela janela de impressão), imagem PNG e JSON.

import { toast } from './avisos.js';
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

// Troca os links por texto simples enquanto a imagem é gerada e depois os devolve.
async function withoutLinks(element, task) {
  const swaps = [...element.querySelectorAll('a')].map((a) => {
    const span = document.createElement('span');
    span.append(...a.childNodes);
    a.replaceWith(span);
    return [a, span];
  });
  try {
    return await task();
  } finally {
    swaps.forEach(([a, span]) => {
      a.append(...span.childNodes);
      span.replaceWith(a);
    });
  }
}

function download(href, filename) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.click();
}

export function exportPDF(character, element) {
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
      <title>${escapeHtml(character.race.name)} ${escapeHtml(character.class.name)} - Ficha Myra T20</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap');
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
          font-family: "DM Serif Display", serif; font-weight: 400; font-size: 26pt; line-height: 1.1; color: #1f1a17;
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
        .equipment-list li::before { content: "🗡️"; font-size: 9pt; }
        .inventory-list li::before { content: "📦"; font-size: 9pt; }
        .money-breakdown strong { font-family: "DM Serif Display", serif; font-weight: 400; font-size: 14pt; color: #b8860b; }
        .money-breakdown div + div { color: #6b6259; font-size: 9pt; }
        .character-card-footer { display: none; }

        .character-id { margin-top: 10px; color: #6b6259; font-size: 8pt; text-align: center; }

        @media print {
          body { padding: 0; }
          @page { size: A4; margin: 15mm; }
        }
      </style>
    </head>
    <body>
      ${clone.outerHTML}
      <div class="character-id">
        ID: ${escapeHtml(character.id)} · Gerado em ${new Date().toLocaleDateString('pt-BR')} · Myra, Gerador de Aventureiros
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

export async function exportPNG(character, element) {
  try {
    if (!window.htmlToImage) await loadScript(HTML_TO_IMAGE);
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 50)));
    const dataUrl = await withoutLinks(element, () => window.htmlToImage.toPng(element, {
      pixelRatio: 2,
      backgroundColor: getComputedStyle(document.body).backgroundColor || '#fff',
      skipFonts: true
    }));
    download(dataUrl, `${character.id}.png`);
  } catch (error) {
    console.error('Erro ao gerar a imagem:', error);
    toast('Erro ao gerar a imagem.', 'warning');
  }
}

export function exportJSON(character) {
  const blob = new Blob([JSON.stringify(character, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  download(url, `${character.id}.json`);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportCharacter(type, character, element) {
  if (type === 'pdf') exportPDF(character, element);
  if (type === 'png') exportPNG(character, element);
  if (type === 'json') exportJSON(character);
}
