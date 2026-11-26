// Prévia flutuante dos links da Wiki dentro dos geradores.
// O MkDocs Material só liga as prévias aos links que já existem quando a página carrega.
// Os links da ficha são criados depois, então esta função faz o mesmo para eles,
// usando as mesmas classes de estilo do Material (md-tooltip2).

const DELAY = 250;
const cache = new Map();
let tooltip = null;
let currentLink = null;
let showTimer = 0;
let hideTimer = 0;

function fetchPreview(url) {
  const page = new URL(url);
  const hash = page.hash.slice(1);
  page.hash = '';
  const key = `${page}#${hash}`;
  if (!cache.has(key)) {
    cache.set(
      key,
      fetch(page)
        .then((response) => (response.ok ? response.text() : Promise.reject(new Error(response.status))))
        .then((html) => {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const heading = hash
            ? doc.querySelector(`article [id="${CSS.escape(decodeURIComponent(hash))}"]`)
            : doc.querySelector('article h1');
          if (!heading) return null;

          // Título e o que vem depois dele, até o próximo título (como no Material).
          const title = document.createElement('h3');
          title.innerHTML = heading.innerHTML;
          const nodes = [title];
          for (let el = heading.nextElementSibling; el && !(el instanceof HTMLHeadingElement); el = el.nextElementSibling) {
            nodes.push(document.importNode(el, true));
          }
          for (const node of nodes) {
            title.querySelectorAll('.headerlink').forEach((a) => a.remove());
            for (const el of [node, ...node.querySelectorAll('[href], [src]')]) {
              for (const attr of ['href', 'src']) {
                const value = el.getAttribute?.(attr);
                if (value && !/^(?:[a-z]+:)?\/\//i.test(value)) el.setAttribute(attr, new URL(value, page).href);
              }
            }
          }
          return nodes;
        })
        .catch(() => null)
    );
  }
  return cache.get(key);
}

function hide() {
  clearTimeout(showTimer);
  if (tooltip) tooltip.classList.remove('md-tooltip2--active');
  const old = tooltip;
  setTimeout(() => old && !old.classList.contains('md-tooltip2--active') && old.remove(), DELAY);
  tooltip = null;
  currentLink = null;
}

function scheduleHide() {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(hide, DELAY);
}

function position(link, box) {
  const rect = link.getBoundingClientRect();
  const height = box.getBoundingClientRect().height;
  const above = rect.top >= window.innerHeight / 2;
  box.style.setProperty('--md-tooltip-host-x', `${rect.left + window.scrollX}px`);
  box.style.setProperty('--md-tooltip-host-y', `${rect.top + window.scrollY}px`);
  box.style.setProperty('--md-tooltip-x', `${rect.width / 2}px`);
  box.style.setProperty('--md-tooltip-y', above ? `${-16 - height}px` : `${16 + rect.height}px`);
  box.classList.toggle('md-tooltip2--top', above);
  box.classList.toggle('md-tooltip2--bottom', !above);
}

async function show(link) {
  const nodes = await fetchPreview(link.href);
  if (!nodes || currentLink !== link) return;
  if (tooltip) tooltip.remove();

  const box = document.createElement('div');
  box.className = 'md-tooltip2';
  box.setAttribute('role', 'dialog');
  const inner = document.createElement('div');
  inner.className = 'md-tooltip2__inner md-typeset';
  inner.append(...nodes.map((n) => n.cloneNode(true)));
  box.append(inner);
  box.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  box.addEventListener('mouseleave', scheduleHide);
  document.body.append(box);
  tooltip = box;

  position(link, box);
  requestAnimationFrame(() => box.classList.add('md-tooltip2--active'));
}

function onEnter(event) {
  const link = event.target.closest?.('a[href]');
  if (!link || !event.currentTarget.contains(link)) return;
  if (new URL(link.href).origin !== location.origin) return;
  clearTimeout(hideTimer);
  if (currentLink === link) return;
  clearTimeout(showTimer);
  if (tooltip) hide();
  currentLink = link;
  link.removeAttribute('title');
  showTimer = setTimeout(() => show(link), DELAY);
}

function onLeave(event) {
  const link = event.target.closest?.('a[href]');
  if (link && link === currentLink) scheduleHide();
}

// Liga as prévias a todos os links que aparecerem dentro de root, agora ou depois.
export function bindPreviews(root) {
  root.addEventListener('mouseover', onEnter);
  root.addEventListener('mouseout', onLeave);
  root.addEventListener('focusin', onEnter);
  root.addEventListener('focusout', onLeave);
  // Com a navegação instantânea, a prévia aberta não pode ficar para trás.
  window.document$?.subscribe(() => hide());
}
