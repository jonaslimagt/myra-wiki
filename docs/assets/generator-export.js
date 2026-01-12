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

    // Verificar se as bibliotecas necessárias estão disponíveis
    if (typeof html2canvas === 'undefined' || typeof jspdf === 'undefined') {
        alert("Bibliotecas de exportação não carregadas. Usando impressão do navegador.");
        exportPDFFallback(character);
        return;
    }

    // Criar um container temporário fora da tela
    const container = document.createElement('div');
    container.style.cssText = `
        position: fixed;
        left: -9999px;
        top: -9999px;
        width: 794px; /* 210mm em pixels (96 DPI) */
        height: 1123px; /* 297mm em pixels */
        background: white;
        z-index: 99999;
    `;
    document.body.appendChild(container);

    // Clonar e preparar o elemento para PDF
    const clone = element.cloneNode(true);
    
    // 1. REMOVER ELEMENTOS INDESEJADOS
    const elementsToRemove = clone.querySelectorAll(
        '.character-actions, .export-menu, button, .lock-btn, .attribute-lock-btn, .toggle-controls-btn'
    );
    elementsToRemove.forEach(el => el.remove());

    // 2. APLICAR TEMA CLARO FIXO
    clone.classList.add('pdf-export', 'theme-light');
    
    // 3. FORÇAR LAYOUT DE DESKTOP
    const twoColLayout = clone.querySelector('.two-column-layout');
    if (twoColLayout) {
        twoColLayout.style.cssText = `
            display: flex !important;
            flex-direction: row !important;
            gap: 40px !important;
            margin: 20px 0 !important;
        `;
    }

    // 4. APLICAR ESTILOS ESPECÍFICOS PARA PDF
    const pdfStyles = document.createElement('style');
    pdfStyles.textContent = `
        /* Forçar tema claro */
        .pdf-export {
            --mg-primary: #4051b5 !important;
            --mg-primary-dark: #303f9f !important;
            --mg-accent: #ff4b19 !important;
            --mg-bg: #ffffff !important;
            --mg-bg-alt: #f8f9fa !important;
            --mg-text: #212529 !important;
            --mg-text-light: #6c757d !important;
            --mg-border: #dee2e6 !important;
        }
        
        /* Estilos base para PDF */
        .pdf-export * {
            box-sizing: border-box;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
        }
        
        .pdf-export .character-card {
            width: 794px !important;
            min-height: 1123px !important;
            padding: 56px !important; /* 15mm em pixels */
            margin: 0 !important;
            background: white !important;
            color: #212529 !important;
            border: 1px solid #dee2e6 !important;
            box-shadow: none !important;
            font-family: 'Open Sans', sans-serif !important;
        }
        
        /* Garantir fontes específicas */
        .pdf-export h1, .pdf-export h2, .pdf-export h3, 
        .pdf-export h4, .pdf-export .field-label,
        .pdf-export .character-card-header h3 {
            font-family: 'Open Sans', sans-serif !important;
            font-weight: 600 !important;
        }
        
        .pdf-export .description-text,
        .pdf-export blockquote,
        .pdf-export .description-text p {
            font-family: 'IBM Plex Serif', serif !important;
            font-style: italic !important;
            font-size: 14px !important;
            line-height: 1.6 !important;
        }
        
        /* Header do card */
        .pdf-export .character-card-header {
            background: #4051b5 !important;
            color: white !important;
            padding: 20px 30px !important;
            margin-bottom: 30px !important;
        }
        
        .pdf-export .character-class {
            background: white !important;
            color: #4051b5 !important;
            font-weight: bold !important;
            padding: 6px 12px !important;
        }
        
        /* Layout de duas colunas */
        .pdf-export .two-column-layout {
            display: flex !important;
            flex-direction: row !important;
            gap: 40px !important;
            margin: 20px 0 !important;
        }
        
        .pdf-export .column {
            flex: 1 !important;
            min-width: 0 !important;
        }
        
        .pdf-export .column-content {
            background: #f8f9fa !important;
            border: 1px solid #dee2e6 !important;
            border-radius: 8px !important;
            padding: 20px !important;
        }
        
        /* Campos */
        .pdf-export .character-field {
            margin-bottom: 16px !important;
            padding-bottom: 12px !important;
            border-bottom: 1px solid #dee2e6 !important;
            font-size: 13px !important;
        }
        
        .pdf-export .field-label {
            color: #4051b5 !important;
            font-weight: 600 !important;
            font-size: 12px !important;
            margin-bottom: 4px !important;
            display: block !important;
        }
        
        .pdf-export .field-value {
            color: #212529 !important;
            font-size: 13px !important;
            line-height: 1.5 !important;
        }
        
        /* Listas */
        .pdf-export .equipment-list,
        .pdf-export .inventory-list {
            list-style: none !important;
            padding-left: 0 !important;
            margin: 8px 0 !important;
        }
        
        .pdf-export .equipment-list li,
        .pdf-export .inventory-list li {
            padding: 4px 0 !important;
            border-bottom: 1px dashed #dee2e6 !important;
            font-size: 12px !important;
        }
        
        .pdf-export .equipment-list li:last-child,
        .pdf-export .inventory-list li:last-child {
            border-bottom: none !important;
        }
        
        /* Descrição */
        .pdf-export .character-description {
            margin: 20px 0 !important;
            padding: 20px !important;
            background: #f8f9fa !important;
            border-left: 4px solid #4051b5 !important;
            border-radius: 4px !important;
        }
        
        .pdf-export .character-description strong {
            font-family: 'Open Sans', sans-serif !important;
            color: #4051b5 !important;
            font-size: 14px !important;
            margin-bottom: 8px !important;
            display: block !important;
        }
        
        /* Rodapé (será adicionado pelo jsPDF) */
        .pdf-footer {
            position: absolute;
            bottom: 20px;
            left: 56px;
            right: 56px;
            text-align: center;
            color: #6c757d !important;
            font-size: 10px !important;
            border-top: 1px solid #dee2e6 !important;
            padding-top: 8px !important;
        }
    `;

    clone.prepend(pdfStyles);
    container.appendChild(clone);

    // 5. ADICIONAR RODAPÉ
    const footer = document.createElement('div');
    footer.className = 'pdf-footer';
    const date = new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    footer.innerHTML = `
        Gerado em ${date} • Myra T20 Character Generator v${character.version || '4.0'} • ID: ${character.id}
    `;
    clone.appendChild(footer);

    // 6. AGUARDAR CARREGAMENTO DAS FONTES
    // Criar uma Promise para garantir que as fontes estejam carregadas
    const waitForFonts = () => {
        return new Promise((resolve) => {
            // Verificar se as fontes já estão carregadas
            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(() => {
                    setTimeout(resolve, 500); // Pequeno delay extra
                }).catch(() => {
                    setTimeout(resolve, 1000); // Fallback
                });
            } else {
                setTimeout(resolve, 1000); // Fallback para navegadores antigos
            }
        });
    };

    // 7. GERAR PDF
    waitForFonts().then(() => {
        const options = {
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff',
            logging: false,
            width: 794,
            height: clone.scrollHeight,
            windowWidth: 794,
            onclone: function(clonedDoc, clonedElement) {
                // Aplicar os mesmos estilos no clone do html2canvas
                clonedElement.classList.add('pdf-export', 'theme-light');
                
                // Forçar fontes no clone também
                clonedElement.style.fontFamily = "'Open Sans', sans-serif";
                
                // Aplicar estilos inline críticos
                const style = clonedDoc.createElement('style');
                style.textContent = `
                    @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');
                    
                    * {
                        font-family: 'Open Sans', sans-serif !important;
                    }
                    
                    .description-text, blockquote {
                        font-family: 'IBM Plex Serif', serif !important;
                        font-style: italic !important;
                    }
                `;
                clonedDoc.head.appendChild(style);
            }
        };

        html2canvas(clone, options).then(canvas => {
            // Remover container temporário
            document.body.removeChild(container);

            // Criar PDF
            const pdf = new jspdf.jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
                compress: true,
                putOnlyUsedFonts: true
            });

            // Dimensões da página A4
            const pageWidth = 210;
            const pageHeight = 297;
            const margin = 15;
            const contentWidth = pageWidth - (2 * margin);
            
            // Calcular altura proporcional
            const imgWidth = contentWidth;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            
            // Adicionar imagem ao PDF
            const imgData = canvas.toDataURL('image/png', 0.95);
            
            // Verificar se cabe em uma página
            if (imgHeight <= (pageHeight - (2 * margin))) {
                // Cabe em uma página
                pdf.addImage(imgData, 'PNG', margin, margin, imgWidth, imgHeight);
            } else {
                // Muito alto - ajustar escala para caber
                const scale = (pageHeight - (2 * margin)) / imgHeight;
                const scaledWidth = imgWidth * scale;
                const scaledHeight = imgHeight * scale;
                
                pdf.addImage(imgData, 'PNG', margin, margin, scaledWidth, scaledHeight);
            }

            // Adicionar metadados
            pdf.setProperties({
                title: `${character.race.name} ${character.class.name}`,
                subject: 'Ficha de Personagem Myra T20',
                author: 'Myra T20 Generator',
                keywords: 'rpg, myra, ficha, personagem, t20',
                creator: `Myra T20 Character Generator v${character.version || '4.0'}`
            });

            // Salvar arquivo
            const filename = `${character.id}_${character.race.name.replace(/\s+/g, '-')}_${character.class.name.replace(/\s+/g, '-')}.pdf`;
            pdf.save(filename);

        }).catch(error => {
            console.error('Erro ao gerar PDF:', error);
            document.body.removeChild(container);
            alert('Erro ao gerar PDF. Tentando método alternativo...');
            exportPDFFallback(character);
        });
    }).catch(error => {
        console.error('Erro ao carregar fontes:', error);
        document.body.removeChild(container);
        exportPDFFallback(character);
    });
}

function exportPDFFallback(character) {
    // Salvar estado original
    const originalTitle = document.title;
    document.title = `${character.id}_${character.race.name}_${character.class.name}`;
    
    // Criar estilos de impressão otimizados
    const style = document.createElement('style');
    style.id = 'print-styles';
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');
        
        @media print {
            * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                color-adjust: exact !important;
            }
            
            body * {
                visibility: hidden;
            }
            
            #character-sheet,
            #character-sheet * {
                visibility: visible !important;
            }
            
            #character-sheet {
                position: absolute !important;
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
                font-family: 'Open Sans', sans-serif !important;
            }
            
            /* Forçar tema claro */
            #character-sheet .character-card-header {
                background: #4051b5 !important;
                color: white !important;
            }
            
            #character-sheet .character-class {
                background: white !important;
                color: #4051b5 !important;
            }
            
            /* Forçar layout desktop */
            #character-sheet .two-column-layout {
                display: flex !important;
                flex-direction: row !important;
                gap: 20px !important;
            }
            
            #character-sheet .column {
                flex: 1 !important;
            }
            
            /* Fontes específicas */
            #character-sheet h1,
            #character-sheet h2,
            #character-sheet h3,
            #character-sheet h4,
            #character-sheet .field-label,
            #character-sheet .character-card-header h3 {
                font-family: 'Open Sans', sans-serif !important;
                font-weight: 600 !important;
            }
            
            #character-sheet .description-text,
            #character-sheet blockquote,
            #character-sheet .description-text p {
                font-family: 'IBM Plex Serif', serif !important;
                font-style: italic !important;
            }
            
            /* Esconder elementos desnecessários */
            #character-sheet .character-actions,
            #character-sheet .export-menu,
            #character-sheet button,
            #character-sheet .lock-btn,
            #character-sheet .attribute-lock-btn {
                display: none !important;
            }
            
            /* Configuração da página */
            @page {
                size: A4;
                margin: 20mm;
            }
        }
    `;
    
    document.head.appendChild(style);
    
    // Disparar impressão
    window.print();
    
    // Limpar após impressão
    setTimeout(() => {
        document.title = originalTitle;
        const styleEl = document.getElementById('print-styles');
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
