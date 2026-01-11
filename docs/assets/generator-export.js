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
    const originalTitle = document.title;

    // O nome do arquivo do PDF será o ID
    document.title = character.id;

    window.print();

    // restaura o título depois da impressão
    setTimeout(() => {
        document.title = originalTitle;
    }, 500);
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
