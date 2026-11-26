// Atalhos Ctrl+G (gerar) e Ctrl+S (salvar) que valem só enquanto o gerador está na página.
// Com a navegação instantânea da Wiki, o gerador some sem recarregar a página;
// por isso o atalho se remove sozinho quando o elemento sai do documento.

export function bindShortcuts(root, { generate, save }) {
  const onKey = (event) => {
    if (!root.isConnected) {
      document.removeEventListener('keydown', onKey);
      return;
    }
    if (!event.ctrlKey || event.altKey || event.shiftKey) return;
    const key = event.key.toLowerCase();
    if (key === 'g') {
      event.preventDefault();
      generate();
    } else if (key === 's') {
      event.preventDefault();
      save();
    }
  };
  document.addEventListener('keydown', onKey);
}
