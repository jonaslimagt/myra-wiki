// Regras do Gerador de Equipamentos: equipamento de classe, inventário e dinheiro.
// Não mexe na página; a tela fica em equipamentos/interface.js.

import { CLASSES } from '../dados/classes.js';
import {
  CONTAINERS,
  EQUIPMENT_PATTERNS,
  INVENTORY_GROUPS,
  MONEY,
  PLACEHOLDERS,
  WEAPON_CATEGORIES
} from '../dados/equipamentos.js';
import { random as defaultRandom } from '../nucleo/aleatorio.js';
import { capitalize, joinList, withArticle, withoutArticle } from '../nucleo/texto.js';

const TOKEN = /\{([=-]?)([^}]+?)(?: x(\d+))?\}/g;

// Troca as marcações {…} de um padrão por itens sorteados.
export function expandPattern(template, random = defaultRandom) {
  return template.replace(TOKEN, (_, mode, body, count) => {
    const isList = body.includes('|') || mode === '=';
    const options = isList ? body.split('|') : WEAPON_CATEGORIES[body];
    if (!options) throw new Error(`Categoria de equipamento desconhecida: ${body}`);

    if (count) {
      return random.sample(options, Number(count)).map(withArticle).join(' e ');
    }
    const item = random.pick(options);
    return mode === '-' ? item : withArticle(item);
  });
}

// Qual conjunto de padrões usar: o do arquétipo, se houver, senão o da classe.
export function patternKeyFor(classId, archetypeName) {
  const classData = CLASSES[classId];
  if (!classData) return 'generic';
  const archetype = classData.archetypes.find((a) => a.name === archetypeName);
  return archetype?.equipment || classData.equipment || 'generic';
}

// "usando uma Adaga e um Escudo Leve" -> ["Adaga", "Escudo Leve"]
export function equipmentItems(text) {
  if (!text) return [];
  const clean = text.replace(/^(não )?usando\s+/, '').trim();
  if (/^(armas naturais|armas improvisadas|nenhuma arma|a arma favorita)/.test(clean)) {
    return [capitalize(clean)];
  }
  if (clean.endsWith(' em cada mão')) {
    return [`${capitalize(withoutArticle(clean.replace(' em cada mão', '')))} 2x`];
  }
  return clean.split(' e ').map((part) => capitalize(withoutArticle(part.trim()))).filter(Boolean);
}

export function generateEquipment(classId, archetypeName = null, random = defaultRandom) {
  const classData = CLASSES[classId];
  const key = patternKeyFor(classId, archetypeName);
  const template = random.weighted(EQUIPMENT_PATTERNS[key], (entry) => (Array.isArray(entry) ? entry[0] : 1));
  const text = expandPattern(Array.isArray(template) ? template[1] : template, random);
  const className = classData
    ? [classData.name, archetypeName].filter(Boolean).join(' ')
    : 'Aventureiro';

  return {
    className,
    description: text,
    items: equipmentItems(text),
    type: key,
    archetype: archetypeName
  };
}

export function fillPlaceholders(item, random) {
  return item.replace(/\[(\w+)\]/g, (match, name) => (PLACEHOLDERS[name] ? random.pick(PLACEHOLDERS[name]) : match));
}

// O primeiro item da lista ganha artigo quando é um nome solto no singular
// ("com uma tinta, ..."), como na versão antiga.
function firstItemArticle(item) {
  const lower = item.toLowerCase();
  if (/^(kit de|equipamento de|ferramentas de|caixa de)/.test(lower)) return item;
  if (/^[aeiou]/.test(lower) || lower.startsWith('há')) return item;
  if (lower.includes('s ') || lower.endsWith('s') || lower.includes(')')) return item;
  return withArticle(item);
}

export function generateMoney(classId, random = defaultRandom) {
  const coin = classId === 'nobre' ? MONEY.noble : random.weighted(MONEY.common, (c) => c.weight);
  const quantity = random.int(coin.min, coin.max);
  return {
    type: coin.plural,
    quantity,
    totalFlorins: quantity * coin.value,
    formatted: `${quantity} ${quantity === 1 ? coin.singular : coin.plural}`
  };
}

export function generateInventory(classId = '', random = defaultRandom) {
  const container = random.pick(CONTAINERS);
  const pool = INVENTORY_GROUPS.flatMap((group) => group.items.map((item) => ({ item, weight: group.weight })));
  const items = random
    .weightedSample(pool, 4, (entry) => entry.weight)
    .map((entry) => fillPlaceholders(entry.item, random));
  const money = generateMoney(classId, random);

  const description =
    `Carrega ${container.article} ${container.name.toLowerCase()} com ` +
    `${joinList(items.map((item, i) => (i === 0 ? firstItemArticle(item) : item)))} e ${money.formatted}.`;

  return { container: container.name, items, money, description };
}

// Equipamento + inventário. classId = 'inventory-only' gera só o inventário.
export function generateComplete(classId, archetypeName = null, random = defaultRandom) {
  const withEquipment = classId !== 'inventory-only';
  const equipment = withEquipment ? generateEquipment(classId, archetypeName, random) : null;
  const inventory = generateInventory(classId, random);

  const description = equipment
    ? `Um ${equipment.className} ${equipment.description}. ${inventory.description}`
    : `Um aventureiro que ${inventory.description.charAt(0).toLowerCase()}${inventory.description.slice(1)}`;

  return {
    className: equipment ? equipment.className : 'Aventureiro',
    equipment,
    inventory,
    description,
    type: withEquipment ? 'complete' : 'inventory-only',
    archetype: archetypeName
  };
}

export function randomClassAndArchetype(random = defaultRandom) {
  const classId = random.key(CLASSES);
  const archetype = random.pick(CLASSES[classId].archetypes)?.name ?? null;
  return { classId, archetype };
}
