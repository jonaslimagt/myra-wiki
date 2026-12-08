// Testes dos geradores. Rode na pasta do repositório com: node --test tests/
// Não precisa instalar nada além do Node.js 18 ou mais novo.

import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';

import { devotionRules, generateAdventurer } from '../docs/assets/geradores/aventureiros/gerador.js';
import { CLASSES } from '../docs/assets/geradores/dados/classes.js';
import { EQUIPMENT_PATTERNS, WEAPON_CATEGORIES } from '../docs/assets/geradores/dados/equipamentos.js';
import { SPECIES } from '../docs/assets/geradores/dados/especies.js';
import { ARCONTES, ATTRIBUTES, COMPLICATIONS, CRAFTS, DRUID_ARCONTES, ORGANIZATIONS, ORIGINS, SKILLS } from '../docs/assets/geradores/dados/personagem.js';
import {
  equipmentItems,
  expandPattern,
  generateComplete,
  generateMoney
} from '../docs/assets/geradores/equipamentos/gerador.js';
import { createRandom } from '../docs/assets/geradores/nucleo/aleatorio.js';

// rng com semente, para os testes darem sempre o mesmo resultado
function seeded(seed = 42) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = createRandom(seeded());
const RUNS = 500;

test('dados: padrões e categorias de equipamento existem', () => {
  for (const c of Object.values(CLASSES)) {
    assert.ok(EQUIPMENT_PATTERNS[c.equipment], `classe ${c.id}: padrão ${c.equipment}`);
    for (const a of c.archetypes) {
      if (a.equipment) assert.ok(EQUIPMENT_PATTERNS[a.equipment], `arquétipo ${a.name}: padrão ${a.equipment}`);
      for (const attr of a.attributes) assert.ok(ATTRIBUTES[attr], `arquétipo ${a.name}: atributo ${attr}`);
    }
  }
  for (const [key, list] of Object.entries(EQUIPMENT_PATTERNS)) {
    for (const entry of list) {
      const template = Array.isArray(entry) ? entry[1] : entry;
      for (const [, mode, body] of template.matchAll(/\{([=-]?)([^}]+?)(?: x\d+)?\}/g)) {
        if (!body.includes('|') && mode !== '=') assert.ok(WEAPON_CATEGORIES[body], `${key}: categoria ${body}`);
      }
    }
  }
  for (const id of DRUID_ARCONTES) assert.ok(ARCONTES.some((a) => a.id === id), `arconte de druida ${id}`);
});

test('dados: links da Wiki apontam para arquivos que existem', (t) => {
  const docs = new URL('../docs/', import.meta.url);
  if (!existsSync(new URL('biblioteca/', docs))) return t.skip('docs/biblioteca ainda não foi gerado');
  const paths = [
    ...Object.values(SPECIES).flatMap((s) => [s.wiki, ...s.subtypes.map((st) => st.wiki)]),
    ...Object.values(CLASSES).map((c) => c.wiki),
    ...ARCONTES.map((a) => a.wiki),
    ...ORGANIZATIONS.map((o) => o.wiki)
  ].filter(Boolean);
  const missing = paths.filter((p) => !existsSync(new URL(p.split('#')[0], docs)));
  assert.deepEqual(missing, []);
});

test('equipamento: padrões geram texto limpo', () => {
  for (const [key, list] of Object.entries(EQUIPMENT_PATTERNS)) {
    for (const entry of list) {
      const text = expandPattern(Array.isArray(entry) ? entry[1] : entry, random);
      assert.doesNotMatch(text, /[{}\n]|\s{2}/, `${key}: "${text}"`);
    }
  }
});

test('equipamento: lista de itens a partir da descrição', () => {
  assert.deepEqual(equipmentItems('usando uma Adaga e um Escudo Leve'), ['Adaga', 'Escudo Leve']);
  assert.deepEqual(equipmentItems('usando uma Pistola em cada mão'), ['Pistola 2x']);
  assert.deepEqual(equipmentItems('não usando nenhuma arma'), ['Nenhuma arma']);
});

test('equipamento: nobres recebem Liras de Platina, mesmo com arquétipo', () => {
  for (let i = 0; i < 20; i++) {
    assert.match(generateComplete('nobre', 'Mercador', random).inventory.money.formatted, /Liras? de Platina/);
  }
  assert.doesNotMatch(generateMoney('ladino', random).formatted, /Platina/);
});

test('equipamento: descrição completa e só inventário', () => {
  const full = generateComplete('ladino', 'Assassino', random);
  assert.match(full.description, /^Um Ladino Assassino (não )?usando .+\. Carrega .+ e .+\.$/);
  assert.equal(full.inventory.items.length, 4);
  const only = generateComplete('inventory-only', null, random);
  assert.match(only.description, /^Um aventureiro que carrega /);
  assert.equal(only.equipment, null);
});

test('aventureiro: escolhas travadas são respeitadas', () => {
  const choices = {
    species: 'elfo',
    subtype: 'do Mar',
    class: 'guerreiro',
    archetype: 'Duelista',
    origin: 'Marujo',
    primary: 'destreza',
    secondary: 'carisma',
    devotion: 'navegante',
    complication: 'ser Azarado'
  };
  const c = generateAdventurer(choices, random);
  assert.equal(c.race.id, 'elfo');
  assert.equal(c.race.subtype, 'do Mar');
  assert.equal(c.class.archetype, 'Duelista');
  assert.equal(c.origin, 'Marujo');
  assert.deepEqual(c.focus, ['destreza', 'carisma']);
  assert.equal(c.devotion.id, 'navegante');
  assert.match(c.description, /^Um Elfo do Mar, Guerreiro Duelista, origem Marujo, devoto da Navegante/);
});

test('aventureiro: sorteios sempre válidos', () => {
  for (let i = 0; i < RUNS; i++) {
    const c = generateAdventurer({}, random);
    const species = SPECIES[c.race.id];
    assert.ok(species);
    assert.equal(Boolean(c.race.subtype), species.subtypes.length > 0);
    assert.ok(CLASSES[c.class.id].archetypes.some((a) => a.name === c.class.archetype));
    assert.ok(c.focus.length >= 1 && c.focus.length <= 2);
    assert.equal(new Set(c.focus).size, c.focus.length);
    const { required, options } = devotionRules(c.class.id, c.class.archetype);
    if (required) assert.ok(options.some((a) => a.id === c.devotion.id), `${c.class.id} ${c.class.archetype} sem devoção válida`);
    assert.doesNotMatch(c.description, /undefined|null|\s{2}|\n/);
    assert.ok(c.description.startsWith(`${species.article} ${species.name}`));
  }
});

test('aventureiro: classe divina com devoção "nenhuma" recebe um arconte permitido', () => {
  for (let i = 0; i < 50; i++) {
    const druid = generateAdventurer({ class: 'druida', devotion: 'none' }, random);
    assert.ok(DRUID_ARCONTES.includes(druid.devotion.id));
    const paladin = generateAdventurer({ class: 'cavaleiro', archetype: 'Paladino', devotion: 'none' }, random);
    assert.notEqual(paladin.devotion.id, 'none');
  }
});

test('espécies: características adicionais e subtipos do Golem', () => {
  assert.deepEqual(
    SPECIES.golem.subtypes.map((s) => s.name),
    ['de Carne', 'de Cristal', 'de Gelo', 'de Madeira', 'de Metal', 'de Pedra', 'de Porcelana', 'de Sucata']
  );
  for (const s of Object.values(SPECIES)) {
    for (const trait of s.traits ?? []) assert.ok(trait.options.length, `${s.id}: ${trait.name} sem opções`);
  }
  const counts = {};
  for (let i = 0; i < RUNS; i++) {
    const c = generateAdventurer({ species: 'oni' }, random);
    assert.deepEqual(c.traits.map((t) => t.name), ['Cor', 'Chifres', 'Sangue Elemental']);
    assert.ok(SPECIES.oni.traits[0].options.some((o) => o.value === c.traits[0].value && c.traits[0].phrase.startsWith("pele ")));
    const g = generateAdventurer({ species: 'golem' }, random);
    assert.match(g.description, /^Um Golem de \S+, /);
    assert.match(g.description, /\. Tem núcleo [^.]+ e tamanho \S+\. /);
    counts[g.traits[1].value] = (counts[g.traits[1].value] ?? 0) + 1;
    assert.equal(generateAdventurer({ species: 'anão' }, random).traits.length, 0);
  }
  // Tamanho 1d6: 1 pequeno, 2-5 médio, 6 grande
  assert.ok(counts['Médio'] > counts.Pequeno && counts['Médio'] > counts.Grande, JSON.stringify(counts));
});

test('espécies: características escolhidas no seletor', () => {
  const c = generateAdventurer({ species: 'deva', trait0: 'polidactilia' }, random);
  assert.equal(c.traits[0].short, 'polidactilia');
  assert.match(c.description, /Possui dois polegares em cada mão\./);
  assert.doesNotMatch(JSON.stringify(SPECIES), /[Vv]ocê/);
  const longShorts = Object.values(SPECIES).flatMap((s) => s.traits ?? []).flatMap((t) => t.options)
    .map((o) => o.short ?? o.value).filter((s) => s.length > 25);
  assert.deepEqual(longShorts, [], 'opções sem versão curta para o seletor');
  const o = generateAdventurer({ species: 'oni', trait0: 'Turquesa', trait1: 'random' }, random);
  assert.equal(o.traits[0].value, 'Turquesa');
  assert.match(o.description, /Tem pele turquesa, /);
});

test('origens: Prisioneiro no lugar de Escravo e complicação Vagaroso', () => {
  assert.ok(ORIGINS.includes('Prisioneiro'));
  assert.ok(!ORIGINS.includes('Escravo'));
  assert.ok(COMPLICATIONS.includes('ser Vagaroso'));
});

test('origens: Membro de Organização só com a opção ligada, metade dos sorteios de guilda', () => {
  let guild = 0;
  let org = 0;
  for (let i = 0; i < 4000; i++) {
    const off = generateAdventurer({}, random);
    assert.notEqual(off.originBase, 'Membro de Organização');
    const on = generateAdventurer({ useOrganizations: true }, random);
    if (on.origin === 'Membro de Guilda') guild++;
    if (on.originBase === 'Membro de Organização') {
      org++;
      assert.match(on.origin, /^(Membro|Ex-membro) (da|do|dos) /);
      assert.ok(on.description.includes(`origem ${on.origin},`));
    }
  }
  assert.ok(org > 0 && guild > 0 && Math.abs(org - guild) < Math.max(org, guild) * 0.6, `${org} x ${guild}`);
});

test('origens: Igreja do Fim nunca tem devoção', () => {
  const base = { useOrganizations: true, origin: 'Membro de Organização' };
  for (let i = 0; i < 200; i++) {
    const c = generateAdventurer(base, random);
    if (c.organization.id === 'igreja-do-fim') assert.equal(c.devotion.id, 'none');
    const cleric = generateAdventurer({ ...base, class: 'clérigo' }, random);
    assert.notEqual(cleric.organization.id, 'igreja-do-fim');
    assert.notEqual(cleric.devotion.id, 'none');
  }
  const forced = generateAdventurer({ ...base, organization: 'igreja-do-fim', class: 'clérigo' }, random);
  assert.notEqual(forced.organization.id, 'igreja-do-fim');
  assert.equal(forced.warnings.length, 1);
  const chosen = generateAdventurer({ ...base, organization: 'igreja-do-fim', class: 'ladino', devotion: 'trapaceiro' }, random);
  assert.equal(chosen.organization.id, 'igreja-do-fim');
  assert.equal(chosen.devotion.id, 'none');
  assert.match(chosen.description, /origem (Membro|Ex-membro) da Igreja do Fim, sem devoções/);
});

test('espécies: modo tabela segue a Tabela Geral de Ancestralidades', () => {
  const total = Object.values(SPECIES).reduce((sum, s) => sum + s.tableWeight, 0);
  assert.ok(Math.abs(total - 100) < 1e-9, `soma ${total}`);
  const counts = {};
  for (let i = 0; i < 6000; i++) {
    const c = generateAdventurer({ speciesMode: 'tabela' }, random);
    counts[c.race.id] = (counts[c.race.id] ?? 0) + 1;
  }
  assert.ok(counts.humano > 500 && counts.humano < 950, `humano ${counts.humano}`);
  assert.ok((counts.golem ?? 0) < 40, `golem ${counts.golem}`);
  assert.ok(!SPECIES.animorfo.subtypes.some((s) => s.name.includes('Viramelo')));
  assert.equal(SPECIES.viramelo.name, 'Animorfo Viramelo');
});

test('espécies: Humano treinado em perícia e Meio-Elfo herda', () => {
  assert.equal(SKILLS.length, 29);
  assert.ok(SKILLS.includes('Misticismo'));
  let oficio = 0;
  for (let i = 0; i < 600; i++) {
    const h = generateAdventurer({ species: 'humano' }, random);
    const t = h.traits[0];
    assert.equal(t.name, 'Treinado em');
    assert.ok(h.description.includes(`É treinado em ${t.value}.`));
    if (t.base === 'Ofício') {
      oficio++;
      assert.match(t.value, new RegExp(`^Ofício \\((${CRAFTS.join('|')})\\)$`));
    }
    const m = generateAdventurer({ species: 'meio-elfo' }, random);
    assert.ok(m.description.includes(`Herda ${m.traits[0].value}.`));
    if (m.traits[0].base === 'Tradição Mercante') assert.match(m.traits[0].value, /^Tradição Mercante \(Ofício: \S+\)$/);
    if (m.traits[0].base === 'Adaptabilidade') assert.match(m.traits[0].value, /^Adaptabilidade \(.+\)$/);
  }
  // Ofício tem peso 2 em 30: cerca de 40 em 600
  assert.ok(oficio > 15 && oficio < 75, `ofício ${oficio}`);
  const lua = generateAdventurer({ species: 'meio-elfo', trait0: 'Elfo da Lua' }, random);
  assert.equal(lua.traits[0].value, 'Herança Élfica Lunar');
  const fogo = generateAdventurer({ species: 'oni', trait2: 'Fogo' }, random);
  assert.match(fogo.description, /e sangue elemental do fogo\./);
});

// ---------------------------------------------------------------- Detalhes do Aventureiro

import { DETAIL_MODES, generateDetails } from '../docs/assets/geradores/aventureiros/detalhes.js';
import { DESCRIPTOR_COMPLICATIONS, DETAIL_WIKI } from '../docs/assets/geradores/dados/caracteristicas.js';

test('detalhes: links das tabelas de Características existem', (t) => {
  const docs = new URL('../docs/', import.meta.url);
  if (!existsSync(new URL('biblioteca/', docs))) return t.skip('docs/biblioteca ainda não foi gerado');
  const missing = Object.values(DETAIL_WIKI).filter((p) => !existsSync(new URL(p, docs)));
  assert.deepEqual(missing, []);
});

test('detalhes: sem detalhes, básico e avançado', () => {
  assert.deepEqual(DETAIL_MODES.map((m) => m.id), ['none', 'basico', 'avancado']);
  assert.equal(generateAdventurer({ details: 'none' }, random).details, undefined);
  assert.equal(generateAdventurer({}, random).details, undefined);
  const basic = generateAdventurer({ details: 'basico' }, random).details;
  assert.deepEqual(basic.items.map((i) => i.id), ['idade', 'porte', 'personalidade', 'objetivos']);
  for (let i = 0; i < RUNS; i++) {
    const c = generateAdventurer({ details: 'avancado' }, random);
    assert.equal(c.details.items.length, 14);
    assert.doesNotMatch(c.details.text, /undefined|null|\s{2}|\n|\(\)/);
    for (const item of c.details.items) {
      assert.ok(item.wiki, item.id);
      assert.ok(item.value || item.list?.length, item.id);
    }
  }
});

test('detalhes: o mesmo personagem sem detalhes não muda o resto da ficha', () => {
  const a = generateAdventurer({}, createRandom(seeded(7)));
  const b = generateAdventurer({ details: 'avancado' }, createRandom(seeded(7)));
  assert.equal(a.description, b.description);
});

test('detalhes: regras da complicação, da origem e da devoção', () => {
  const find = (d, id) => d.items.find((i) => i.id === id);
  for (let i = 0; i < 100; i++) {
    const icon = generateDetails({ complication: 'ser Iconoclasta', devotionId: 'none' }, 'avancado', random);
    assert.equal(find(icon, 'fe').value, 'Cético');
    assert.notEqual(find(icon, 'objetivos').value, 'Fé');
    assert.ok(!/Devoto|Fanático/.test(find(icon, 'descritores').value));

    const franz = generateDetails({ complication: 'ser Franzino' }, 'basico', random);
    assert.equal(find(franz, 'porte').list[1].value, 'Esguio, quase frágil');
    const fraco = generateDetails({ complication: 'ser Fracote' }, 'basico', random);
    assert.doesNotMatch(find(fraco, 'porte').list[1].value, /Atlético|Musculoso/);
    const baixo = generateDetails({ complication: 'ser Baixinho' }, 'avancado', random);
    assert.match(find(baixo, 'porte').list[0].value, /^(Muito baixo|Baixo)$/);
    assert.equal(find(baixo, 'marca').list[0].value, 'Baixinho');

    const distraido = generateDetails({ complication: 'ser Distraído' }, 'avancado', random);
    assert.ok(!/Avoado|Esquecido/.test(find(distraido, 'descritores').value));
    assert.notEqual(find(distraido, 'peculiaridades').value, 'Distraído');

    const devoto = generateDetails({ devotionId: 'navegante' }, 'avancado', random);
    assert.equal(find(devoto, 'fe').note, 'com devoção');

    const nobre = generateDetails({ origin: 'Aristocrata' }, 'avancado', random);
    assert.equal(find(nobre, 'origem').list[1].value, 'Nobre');
    const amnesico = generateDetails({ origin: 'Amnésico' }, 'avancado', random);
    assert.equal(find(amnesico, 'origem').list[0].value, 'Não se lembra');

    const eventos = find(generateDetails({}, 'avancado', random), 'eventos').list;
    assert.equal(new Set(eventos.map((e) => e.value)).size, eventos.length);
  }
  assert.ok(Object.keys(DESCRIPTOR_COMPLICATIONS).length > 0);
});

test('aventureiro: iconoclasta só tem devoção quando a classe exige', () => {
  for (let i = 0; i < 200; i++) {
    const c = generateAdventurer({ class: 'guerreiro', complication: 'ser Iconoclasta' }, random);
    assert.equal(c.devotion.id, 'none');
  }
});
