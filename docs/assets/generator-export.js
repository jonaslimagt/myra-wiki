function setupExportMenu() {
    const btn = document.getElementById("export-btn");
    const menu = document.getElementById("export-dropdown");

    if (!btn || !menu) return;

    btn.addEventListener("click", () => {
        menu.style.display =
            menu.style.display === "block" ? "none" : "block";
    });

    menu.addEventListener("click", (e) => {
        const type = e.target.dataset.export;
        if (!type) return;

        const character = window.unifiedGenerator?.currentCharacter;
        if (!character) {
            alert("Nenhum personagem gerado.");
            return;
        }

        if (type === "pdf") exportPDF(character);
        if (type === "png") exportPNG(character);
        if (type === "json") exportJSON(character);

        menu.style.display = "none";
    });
}

function exportPDF(character) {
    const element = document.getElementById("character-sheet");
    if (!element) {
        alert("Ficha não encontrada.");
        return;
    }

    // Clonar o elemento para manipulação
    const clone = element.cloneNode(true);
    
    // Remover elementos interativos
    const elementsToRemove = clone.querySelectorAll(
        '.character-actions, .export-menu, button, .lock-btn, .attribute-lock-btn, .toggle-controls-btn'
    );
    elementsToRemove.forEach(el => el.remove());
    
    // Aplicar classes para impressão
    clone.classList.add('pdf-export', 'theme-light', 'force-desktop-layout');
    
    // Criar HTML otimizado para PDF
    const htmlContent = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${character.race.name} ${character.class.name} - Ficha Myra T20</title>
            <style>
                /* Importar fontes */
                @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');
                
                /* Reset e configurações de página */
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: 'Open Sans', sans-serif;
                    font-size: 11pt;
                    line-height: 1.5;
                    color: #333;
                    background: white;
                    padding: 20mm;
                    width: 210mm;
                    min-height: 297mm;
                }
                
                /* Container principal */
                .character-card {
                    background: white;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                /* Header */
                .character-card-header {
                    background: #4051b5;
                    color: white;
                    padding: 15px 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .character-card-header h3 {
                    font-family: 'Open Sans', sans-serif;
                    font-size: 18pt;
                    font-weight: 700;
                    margin: 0;
                }
                
                .character-class {
                    background: white;
                    color: #4051b5;
                    padding: 6px 12px;
                    border-radius: 4px;
                    font-weight: 600;
                    font-size: 12pt;
                }
                
                /* Descrição */
                .character-description {
                    padding: 15px 20px;
                    border-bottom: 1px solid #eee;
                }
                
                .character-description strong {
                    display: block;
                    font-family: 'Open Sans', sans-serif;
                    font-size: 11pt;
                    color: #4051b5;
                    margin-bottom: 8px;
                }
                
                .description-text {
                    font-family: 'IBM Plex Serif', serif;
                    font-style: italic;
                    font-size: 12pt;
                    line-height: 1.6;
                    color: #444;
                    margin: 0;
                    padding-left: 10px;
                    border-left: 3px solid #4051b5;
                }
                
                /* Corpo com duas colunas */
                .character-card-body {
                    padding: 20px;
                }
                
                .two-column-layout {
                    display: flex;
                    gap: 30px;
                }
                
                .column {
                    flex: 1;
                }
                
                .column-content {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
                
                /* Campos */
                .character-field {
                    padding-bottom: 12px;
                    border-bottom: 1px solid #eee;
                }
                
                .character-field:last-child {
                    border-bottom: none;
                }
                
                .field-label {
                    font-family: 'Open Sans', sans-serif;
                    font-weight: 600;
                    font-size: 10pt;
                    color: #4051b5;
                    margin-bottom: 4px;
                    display: block;
                }
                
                .field-value {
                    font-family: 'Open Sans', sans-serif;
                    font-size: 11pt;
                    color: #333;
                    line-height: 1.4;
                }
                
                /* Listas */
                .equipment-list,
                .inventory-list {
                    list-style: none;
                    margin: 5px 0;
                    padding-left: 20px;
                }
                
                .equipment-list li,
                .inventory-list li {
                    padding: 3px 0;
                    font-size: 10pt;
                    position: relative;
                }
                
                .equipment-list li:before,
                .inventory-list li:before {
                    content: "•";
                    color: #4051b5;
                    font-weight: bold;
                    position: absolute;
                    left: -15px;
                }
                
                /* Dinheiro */
                .money-section {
                    background: #f8f9fa;
                    padding: 10px;
                    border-radius: 4px;
                    border-left: 3px solid #28a745;
                }
                
                .money-breakdown {
                    font-size: 10pt;
                }
                
                /* ID no rodapé */
                .character-id {
                    font-family: 'Open Sans', sans-serif;
                    font-size: 9pt;
                    color: #666;
                    text-align: center;
                    padding: 10px;
                    border-top: 1px solid #eee;
                    margin-top: 20px;
                }
                
                /* Controles de impressão */
                @media print {
                    body {
                        padding: 15mm;
                    }
                    
                    .character-card {
                        box-shadow: none;
                        border: 1px solid #ccc;
                    }
                    
                    @page {
                        size: A4;
                        margin: 15mm;
                    }
                }
            </style>
        </head>
        <body>
            ${clone.outerHTML}
            <div class="character-id">
                ID: ${character.id} | Gerado em ${new Date().toLocaleDateString('pt-BR')} 
                | Myra T20 Character Generator v${character.version || '4.0'}
            </div>
        </body>
        </html>
    `;
    
    // Abrir nova janela para impressão
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        alert('Por favor, permita pop-ups para gerar o PDF.');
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

function exportPDFFallback(character) {
    // Salvar estado original
    const originalTitle = document.title;
    document.title = `${character.race.name} ${character.class.name} - Myra T20`;
    
    // Criar estilos temporários de impressão
    const style = document.createElement('style');
    style.id = 'print-styles-temp';
    style.textContent = `
        @media print {
            /* Reset completo */
            body, html {
                margin: 0 !important;
                padding: 0 !important;
                width: 100% !important;
                background: white !important;
            }
            
            /* Mostrar apenas o card */
            body > *:not(#character-sheet) {
                display: none !important;
            }
            
            #character-sheet {
                display: block !important;
                visibility: visible !important;
                position: relative !important;
                top: 0 !important;
                left: 0 !important;
                width: 100% !important;
                max-width: none !important;
                margin: 0 !important;
                padding: 20mm !important;
                background: white !important;
                color: black !important;
                border: none !important;
                box-shadow: none !important;
                font-family: 'Open Sans', Arial, sans-serif !important;
                font-size: 12pt !important;
                page-break-inside: avoid !important;
            }
            
            /* Tema claro */
            .character-card-header {
                background: #4051b5 !important;
                color: white !important;
            }
            
            .character-class {
                background: white !important;
                color: #4051b5 !important;
            }
            
            /* Layout de duas colunas */
            .two-column-layout {
                display: flex !important;
                flex-direction: row !important;
                gap: 30px !important;
            }
            
            .column {
                flex: 1 !important;
            }
            
            /* Fontes específicas */
            .description-text,
            .description-text p {
                font-family: 'IBM Plex Serif', Georgia, serif !important;
                font-style: italic !important;
            }
            
            /* Esconder botões */
            .character-actions,
            .export-menu,
            button {
                display: none !important;
            }
            
            /* Configuração da página A4 */
            @page {
                size: A4;
                margin: 20mm;
            }
        }
    `;
    
    document.head.appendChild(style);
    
    // Disparar impressão
    window.print();
    
    // Restaurar após impressão
    setTimeout(() => {
        document.title = originalTitle;
        const styleEl = document.getElementById('print-styles-temp');
        if (styleEl) {
            styleEl.remove();
        }
    }, 1000);
}

function exportPNG(character) {
    const element = document.getElementById("character-sheet");
    if (!element) {
        alert("Ficha não encontrada.");
        return;
    }

    // espera o browser finalizar layout
    requestAnimationFrame(() => {
        setTimeout(() => {
            htmlToImage.toPng(element, {
                pixelRatio: 2,
                useCORS: true,
                backgroundColor: getComputedStyle(document.body).backgroundColor || "#fff",
                skipFonts: true
            })
                .then(dataUrl => {
                    const link = document.createElement("a");
                    link.download = `${character.id}.png`;
                    link.href = dataUrl;
                    link.click();
                })
                .catch(err => {
                    console.error("Erro PNG:", err);
                    alert("Erro ao gerar imagem.");
                });
        }, 50);
    });
}

function exportJSON(character) {
    const blob = new Blob(
        [JSON.stringify(character, null, 2)],
        { type: "application/json" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${character.id}.json`;
    link.click();
}
