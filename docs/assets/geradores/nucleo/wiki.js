// Links dos geradores para as páginas da Wiki.
// Os dados guardam o caminho do arquivo em docs/ (ex.: biblioteca/ancestralidades/anao.md).

// Este arquivo fica em <site>/assets/geradores/nucleo/, então a raiz do site está três pastas acima.
// (Não dá para usar a configuração da página: com a navegação instantânea ela fica desatualizada.)
const SITE_ROOT = new URL('../../../', import.meta.url);

export function wikiUrl(path) {
  if (!path) return null;
  const [file, anchor] = path.split('#');
  const page = file.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/');
  return new URL(page + (anchor ? `#${anchor}` : ''), SITE_ROOT).href;
}
