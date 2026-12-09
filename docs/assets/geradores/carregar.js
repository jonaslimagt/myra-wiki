// Carrega os geradores só nas páginas que têm um.
// Funciona com a navegação instantânea do MkDocs Material: a cada troca de página,
// procura os contêineres e monta o gerador correspondente.
(function () {
  var GENERATORS = {
    'character-generator': 'aventureiros/interface.js',
    'equipment-generator': 'equipamentos/interface.js',
    'monster-generator': 'monstros/interface.js',
    'adventure-generator': 'aventuras/interface.js',
    'npc-generator': 'npcs/interface.js',
    'gear-generator': 'itens/armas.js',
    'trinket-generator': 'itens/quinquilharias.js'
  };
  var base = document.currentScript.src;

  function showError(el, error) {
    console.error('Erro no gerador:', error);
    el.innerHTML =
      '<div class="generator-error"><h3>Erro no gerador</h3><p>' +
      String(error && error.message ? error.message : error).replace(/[<>&]/g, '') +
      '</p><p>Recarregue a página.</p></div>';
  }

  function mountAll() {
    Object.keys(GENERATORS).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.dataset.mounted) return;
      el.dataset.mounted = 'true';
      import(new URL(GENERATORS[id], base).href)
        .then(function (module) { module.mount(el); })
        .catch(function (error) { showError(el, error); });
    });
  }

  if (window.document$) {
    window.document$.subscribe(mountAll);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
})();
