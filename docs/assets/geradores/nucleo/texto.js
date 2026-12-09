// Funções de texto em português.

export function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
}

// "a", "a e b", "a, b e c"
export function joinList(items) {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`;
}

// O gênero vem da primeira palavra do nome ("Besta Leve" -> besta -> uma).
const FEMININE_WORDS = ['foice', 'rede', 'corrente', 'chave', 'lente'];
const MASCULINE_WORDS = ['mapa', 'dia', 'sistema', 'diadema', 'emblema', 'diapasão'];

// Nomes cujo gênero não sai da regra abaixo (seguem as tabelas de Armas do vault).
const ARTICLE_EXCEPTIONS = {
  'kopesh': 'uma', 'katar': 'uma', 'montante': 'uma', 'neko-te': 'uma', 'shuriken': 'uma',
  'wakizashi': 'uma', 'lança-chamas': 'um'
};

// Põe "um" ou "uma" antes do nome de um item, se ele ainda não tiver artigo.
export function withArticle(item) {
  if (!item) return '';
  const lower = item.toLowerCase();
  if (/^(uma?|o|a) /.test(lower) || lower.startsWith('componentes')) return item;
  if (ARTICLE_EXCEPTIONS[lower]) return `${ARTICLE_EXCEPTIONS[lower]} ${item}`;

  const first = lower.split(/[\s-]/)[0];
  const feminine =
    FEMININE_WORDS.includes(first) || (!MASCULINE_WORDS.includes(first) && /(a|as|ã|ade|gem|ção|são)$/.test(first));
  const plural = /[aeo]s$/.test(first);
  const article = plural ? (feminine || first.endsWith('as') ? 'umas' : 'uns') : feminine ? 'uma' : 'um';
  return `${article} ${item}`;
}

// Tira "um"/"uma" do começo.
export function withoutArticle(item) {
  return item.replace(/^(uma?)\s+/i, '');
}

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}
