// Regras do Gerador de NPCs que não estão nas tabelas do vault (definidas com o Jonas em 2026-12-08).
// As profissões, os ramos e as tabelas de Classe Social, Tempo de Ofício e Patamar ficam em
// dados/profissoes.js, gerado do vault. Aqui ficam os níveis do local e os ajustes do sorteio.

// Ramo das profissões navais (opção "Profissões navais").
export const NAVAL_BRANCH = 'mar';

// Nível do local. branches: multiplicador do peso de cada ramo da Tabela Geral (sem o ramo, vale 1).
// family: chance de cada família, na ordem Miserável, Pobre, Modesta, Confortável, Rica, Nobre.
// professions: multiplicador de profissões específicas, em qualquer ramo.
const HIGH_POSTS = ['General', 'Marechal', 'Brigadeiro', 'Ministro', 'Vizir', 'Regente', 'Ditador', 'Banqueiro',
  'Mestre de guilda', 'Marquês', 'Duque', 'Daimyo', 'Infante', 'Príncipe', 'Rei', 'Imperador'];
const times = (names, value) => Object.fromEntries(names.map((name) => [name, value]));

export const DEFAULT_LEVEL = 'comum';
export const LEVELS = [
  {
    id: 'pobre', name: 'Pobre', phrase: 'Bairro pobre, vila esquecida, gente que mal se sustenta',
    branches: { campo: 1.5, mar: 1.2, estrada: 1.3, mercado: 0.7, oficina: 1, atelie: 0.6, casa: 1.2, saber: 0.4, palco: 0.8, exercito: 0.8, aventura: 1.2, lei: 0.6, corte: 0, submundo: 2 },
    family: [30, 40, 20, 8, 2, 0]
  },
  { id: 'comum', name: 'Comum', phrase: 'Uma cidade como outra qualquer', branches: {}, family: [10, 30, 35, 17, 6, 2] },
  {
    id: 'elevado', name: 'Elevado', phrase: 'Bairro próspero, cidade rica, gente bem de vida',
    branches: { campo: 0.5, mar: 0.8, estrada: 0.7, mercado: 1.5, taverna: 1.2, oficina: 1.2, atelie: 1.5, casa: 1.3, cura: 1.3, saber: 1.8, palco: 1.5, fe: 1.3, aventura: 1, lei: 1.5, corte: 2, submundo: 0.5 },
    family: [3, 15, 35, 30, 12, 5]
  },
  {
    id: 'burgues', name: 'Burguês', phrase: 'Muitos ricos, poucos nobres: a cidade dos mercadores',
    branches: { campo: 0.3, estrada: 0.8, mercado: 3, taverna: 1.5, oficina: 1.5, atelie: 2, casa: 1.5, cura: 1.5, saber: 2, palco: 1.5, exercito: 0.8, aventura: 1.2, lei: 1.5, corte: 1.5, submundo: 0.7 },
    family: [2, 10, 28, 30, 25, 5]
  },
  {
    id: 'suntuoso', name: 'Suntuoso', phrase: 'Ricos e nobres na mesma medida',
    branches: { campo: 0.3, mar: 0.8, estrada: 0.6, mercado: 2, taverna: 1.5, atelie: 2, casa: 2, cura: 1.5, saber: 1.5, palco: 2, fe: 1.5, exercito: 1.2, lei: 2, corte: 4, submundo: 0.6 },
    family: [2, 8, 20, 25, 25, 20]
  },
  {
    id: 'aristocratico', name: 'Aristocrático', phrase: 'Mais nobres que ricos: a corte manda',
    branches: { campo: 0.4, mar: 0.6, estrada: 0.5, mercado: 1.2, oficina: 0.8, atelie: 1.5, casa: 2.5, cura: 1.3, saber: 1.5, palco: 1.5, fe: 1.5, exercito: 1.5, lei: 2, corte: 6, submundo: 0.5 },
    family: [2, 8, 20, 22, 18, 30]
  },
  {
    id: 'promiscuo', name: 'Promíscuo', phrase: 'Bordéis, tavernas, palcos e apostas',
    branches: { campo: 0.5, mar: 1.2, mercado: 1.2, taverna: 2.5, oficina: 0.8, atelie: 1.2, saber: 0.7, palco: 3, fe: 0.7, exercito: 0.8, aventura: 1.5, lei: 0.7, submundo: 2.5 },
    family: [15, 30, 30, 15, 8, 2],
    professions: { ...times(['Prostituta', 'Dono de bordel', 'Apostador'], 4), ...times(['Dançarino', 'Gueixa', 'Músico'], 2) }
  },
  {
    id: 'criminoso', name: 'Criminoso', phrase: 'Mais criminosos que o normal',
    branches: { campo: 0.7, mar: 1.5, estrada: 1.3, taverna: 1.5, oficina: 0.8, atelie: 0.7, casa: 0.8, cura: 0.8, saber: 0.5, fe: 0.7, exercito: 0.5, aventura: 2, lei: 0.5, corte: 0.3, submundo: 4 },
    family: [25, 35, 25, 10, 4, 1],
    professions: times(['Ladrão', 'Trapaceiro', 'Contrabandista', 'Salteador', 'Assassino', 'Espião'], 2)
  },
  {
    id: 'rural', name: 'Rural', phrase: 'Vilas, aldeias e campo aberto',
    branches: { campo: 4, estrada: 1.5, mercado: 0.4, taverna: 0.8, oficina: 0.8, atelie: 0.3, casa: 0.6, cura: 0.8, saber: 0.2, palco: 0.4, exercito: 0.5, aventura: 0.8, lei: 0.5, corte: 0.3, submundo: 0.5 },
    family: [20, 40, 28, 9, 2, 1],
    professions: times(HIGH_POSTS, 0.1)
  }
];

// Ao sortear a família de quem já tem ramo: peso = chance da família no local × (BASE + vezes que o
// ramo aparece na coluna da família em Classe Social e Profissão). Assim um nobre ainda pode ser
// camponês, mas é raro.
export const FAMILY_BRANCH_BASE = 0.25;

// Classe de quem tem patamar: se a profissão tem o nome de uma classe ou arquétipo, usa essa classe.
// Aqui ficam só os casos em que o nome não bate.
export const CLASS_HINTS = {
  Necromante: { class: 'arcanista' },
  Dançarino: { class: 'bardo', archetype: 'Bailarino' },
  'Bobo da corte': { class: 'bardo', archetype: 'Bufão' },
  Inventor: { class: 'artífice', archetype: 'Engenheiro' },
  Herbanário: { class: 'druida', archetype: 'Herbalista' },
  Bucaneiro: { class: 'atirador', archetype: 'Bucaneiro' },
  Pirata: { class: 'atirador', archetype: 'Bucaneiro' },
  Corsário: { class: 'atirador', archetype: 'Bucaneiro' },
  Espadachim: { class: 'guerreiro', archetype: 'Duelista' },
  Soldado: { class: 'guerreiro' },
  Mercenário: { class: 'guerreiro' },
  'Caçador de monstros': { class: 'patrulheiro' },
  Ronin: { class: 'cavaleiro', archetype: 'Samurai' },
  'Draconauta': { class: 'cavaleiro', archetype: 'Ginete' }
};

// ---------------------------------------------------------------- organizações
// Chance de um NPC ser filiado a uma das Organizações de Myra (dados/personagem.js).
// Quem tem afinidade com alguma organização (pela profissão ou pela espécie) tem mais chance.
export const ORGANIZATION_CHANCE = { base: 0.08, branch: 0.15, strong: 0.35 };
// Peso de cada tipo de afinidade no sorteio da organização (toda organização vale 1 de base).
export const AFFINITY_WEIGHTS = { profession: 12, species: 8, branch: 3, classed: 4 };

// Afinidades de cada organização (ids de dados/personagem.js). professions: nomes das tabelas de
// Profissões; branches: ids dos ramos; species: ids de dados/especies.js; classed: NPC com classe.
export const ORGANIZATION_AFFINITY = {
  'adaga-da-montanha': { professions: ['Rebelde', 'Assassino', 'Espião', 'Cultista', 'Salteador'], species: ['oni'] },
  'armada-do-tridente-sagrado': { professions: ['Capitão de navio', 'Navegador', 'Timoneiro', 'Imediato', 'Contramestre', 'Mergulhador', 'Artilheiro'], branches: ['mar'], species: ['tritao'] },
  'clarim-da-manha': { professions: ['Arauto', 'Xerife', 'Capelão', 'Diplomata', 'Conselheiro', 'Juiz', 'Advogado', 'Professor', 'Curandeiro'], branches: ['lei'] },
  'guilda-do-aco-draconico': { professions: ['Aventureiro', 'Caçador de monstros', 'Explorador', 'Cartógrafo', 'Caçador de recompensas'], branches: ['aventura'], classed: true },
  'guilda-do-caixeiro-viajante': { professions: ['Mercador', 'Ambulante', 'Líder de caravana', 'Carreteiro', 'Mercador de especiarias', 'Comerciante', 'Banqueiro', 'Mensageiro'], branches: ['mercado', 'estrada'] },
  'horda-do-mar': { professions: ['Pirata', 'Corsário', 'Galeote', 'Contramestre'], species: ['orque', 'meio-orque'] },
  'igreja-do-fim': { professions: ['Cultista', 'Profeta', 'Necromante', 'Pária', 'Refugiado', 'Sobrevivente', 'Oráculo'] },
  'irmao-renegado': { professions: ['Mercenário', 'Guarda-costas', 'Pária', 'Lutador', 'Caçador de recompensas', 'Lorde da guerra'], species: ['anão', 'orque'] },
  'olhos-da-noite': { professions: ['Ladrão', 'Espião', 'Trapaceiro', 'Contrabandista', 'Pedinte', 'Criança de rua', 'Catador'], branches: ['submundo'] },
  'ordem-de-athar': { professions: ['Cavaleiro', 'Mago', 'Paladino', 'Escudeiro', 'Feiticeiro', 'Clérigo', 'Caçador de monstros'], branches: ['exercito'] },
  'ordem-dos-draconautas': { professions: ['Draconauta', 'Domador', 'Falcoeiro', 'Mestre de cães', 'Tratador', 'Batedor', 'Patrulheiro'] },
  'ordem-postal': { professions: ['Mensageiro', 'Paquete', 'Cocheiro', 'Carreteiro', 'Pregoeiro'], branches: ['estrada'] },
  'pequena-familia': { professions: ['Taverneiro', 'Estalajadeiro', 'Comerciante', 'Dono de bordel', 'Contrabandista', 'Assassino'], branches: ['taverna'], species: ['pequenino'] },
  'rosa-azul': { professions: ['Mago', 'Bibliotecário', 'Arquivista', 'Estudioso', 'Historiador', 'Sacerdote', 'Bruxo'], species: ['oni'] }
};

// ---------------------------------------------------------------- devoção e boatos
// Profissões que sempre têm devoção a um Arconte. Os outros NPCs têm DEVOTION_CHANCE (personagem.js).
export const DEVOTED_PROFESSIONS = ['Sacerdote', 'Frade', 'Clérigo', 'Capelão', 'Monge', 'Paladino', 'Profeta', 'Oráculo', 'Caçador de bruxas'];

// Quantos boatos o NPC sabe, no modo aleatório (1d6): 1-2 nenhum, 3-4 um, 5 dois, 6 três.
export const RUMOR_COUNT_D6 = [0, 0, 1, 1, 2, 3];
