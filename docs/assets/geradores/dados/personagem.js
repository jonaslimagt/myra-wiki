// Tabelas do Gerador de Aventureiros: atributos, origens, complicações e arcontes.

export const ATTRIBUTES = {
  'força': { name: 'Força', abbrev: 'FOR' },
  destreza: { name: 'Destreza', abbrev: 'DES' },
  'constituição': { name: 'Constituição', abbrev: 'CON' },
  'inteligência': { name: 'Inteligência', abbrev: 'INT' },
  sabedoria: { name: 'Sabedoria', abbrev: 'SAB' },
  carisma: { name: 'Carisma', abbrev: 'CHA' }
};

export const ORIGINS = [
  'Acólito', 'Amigo dos Animais', 'Amnésico', 'Aristocrata', 'Artesão', 'Artista',
  'Assistente de Laboratório', 'Batedor', 'Capanga', 'Charlatão', 'Circense', 'Criminoso',
  'Curandeiro', 'Eremita', 'Estudioso', 'Fazendeiro', 'Forasteiro', 'Gladiador',
  'Guarda', 'Herdeiro', 'Herói Camponês', 'Marujo', 'Mateiro', 'Membro de Guilda', 'Mercador',
  'Minerador', 'Nômade', 'Pivete', 'Prisioneiro', 'Refugiado', 'Seguidor', 'Selvagem', 'Soldado', 'Taverneiro',
  'Trabalhador'
];

// Perícias do Ventura RPG (para o Humano "É treinado em" e a Adaptabilidade do Meio-Elfo).
export const SKILLS = [
  'Acrobacia', 'Adestramento', 'Atletismo', 'Atuação', 'Cavalgar', 'Conhecimento', 'Cura', 'Diplomacia',
  'Enganação', 'Fortitude', 'Furtividade', 'Guerra', 'Iniciativa', 'Intimidação', 'Intuição', 'Investigação',
  'Jogatina', 'Ladinagem', 'Luta', 'Misticismo', 'Nobreza', 'Ofício', 'Percepção', 'Pilotagem', 'Pontaria',
  'Reflexos', 'Religião', 'Sobrevivência', 'Vontade'
];

// Ofícios, um para cada kit da tabela Kit de Ferramentas. Disfarce, ladrão e medicamentos ficam de fora:
// são ferramentas de Enganação, Ladinagem e Cura.
export const CRAFTS = [
  'Armeiro', 'Artesão', 'Alquimista', 'Pedreiro', 'Alfaiate', 'Escriba', 'Carpinteiro', 'Cartógrafo',
  'Cozinheiro', 'Engenhoqueiro', 'Joalheiro', 'Pintor', 'Pescador'
];

// Membro de Organização é a variante de Membro de Guilda com as organizações de Myra.
// Com a opção "Usar as Organizações de Myra" ligada, o sorteio que cair em Membro de Guilda
// vira Membro de Organização com 50% de chance (as duas juntas valem o mesmo que uma origem).
export const GUILD_ORIGIN = 'Membro de Guilda';
export const ORGANIZATION_ORIGIN = 'Membro de Organização';
export const ORGANIZATION_CHANCE = 0.5;

// preposition: "Membro da Ordem Postal", "Ex-membro dos Olhos da Noite".
// noDevotion: membros dessa organização nunca são devotos.
export const ORGANIZATIONS = [
  { id: 'adaga-da-montanha', name: 'Adaga da Montanha', preposition: 'da', wiki: 'biblioteca/organizacoes/adaga-da-montanha/adaga-da-montanha.md' },
  { id: 'armada-do-tridente-sagrado', name: 'Armada do Tridente Sagrado', preposition: 'da', wiki: 'biblioteca/organizacoes/armada-do-tridente-sagrado/armada-do-tridente-sagrado.md' },
  { id: 'clarim-da-manha', name: 'Clarim da Manhã', preposition: 'do', wiki: 'biblioteca/organizacoes/clarim-da-manha/clarim-da-manha.md' },
  { id: 'guilda-do-aco-draconico', name: 'Guilda do Aço Dracônico', preposition: 'da', wiki: 'biblioteca/organizacoes/guilda-do-aco-draconico/guilda-do-aco-draconico.md' },
  { id: 'guilda-do-caixeiro-viajante', name: 'Guilda do Caixeiro Viajante', preposition: 'da', wiki: 'biblioteca/organizacoes/guilda-do-caixeiro-viajante/guilda-do-caixeiro-viajante.md' },
  { id: 'horda-do-mar', name: 'Horda do Mar', preposition: 'da', wiki: 'biblioteca/organizacoes/horda-do-mar/horda-do-mar.md' },
  { id: 'igreja-do-fim', name: 'Igreja do Fim', preposition: 'da', wiki: 'biblioteca/organizacoes/igreja-do-fim/igreja-do-fim.md', noDevotion: true },
  { id: 'irmao-renegado', name: 'Irmão Renegado', preposition: 'do', wiki: 'biblioteca/organizacoes/irmao-renegado/irmao-renegado.md' },
  { id: 'olhos-da-noite', name: 'Olhos da Noite', preposition: 'dos', wiki: 'biblioteca/organizacoes/olhos-da-noite/olhos-da-noite.md' },
  { id: 'ordem-de-athar', name: 'Ordem de Athar', preposition: 'da', wiki: 'biblioteca/organizacoes/ordem-de-athar/ordem-de-athar.md' },
  { id: 'ordem-dos-draconautas', name: 'Ordem dos Draconautas', preposition: 'da', wiki: 'biblioteca/organizacoes/ordem-dos-draconautas/ordem-dos-draconautas.md' },
  { id: 'ordem-postal', name: 'Ordem Postal', preposition: 'da', wiki: 'biblioteca/organizacoes/ordem-postal/ordem-postal.md' },
  { id: 'pequena-familia', name: 'Pequena Família', preposition: 'da', wiki: 'biblioteca/organizacoes/pequena-familia/pequena-familia.md' },
  { id: 'rosa-azul', name: 'Rosa Azul', preposition: 'da', wiki: 'biblioteca/organizacoes/rosa-azul/rosa-azul.md' }
];

// Vínculo com a organização: membro ativo (peso 2) ou ex-membro (peso 1).
export const ORGANIZATION_STATUS = [
  { id: 'membro', label: 'Membro', weight: 2 },
  { id: 'ex-membro', label: 'Ex-membro', weight: 1 }
];

// Texto completa a frase "Tem como complicação ...".
export const COMPLICATIONS = [
  'ter um Alter-Ego', 'ter um Formato Anômalo', 'estar Apaixonado', 'ser Assombrado',
  'ser Azarado', 'ser Baixinho', 'ser Cabeça Quente', 'ser Caolho', 'ser Chato',
  'ser Cleptomaníaco', 'seguir o Código do Anonimato', 'seguir o Código de Caçador',
  'seguir o Código do Golem', 'seguir o Código do Herói', 'seguir o Código de Honra',
  'seguir o Código da Honestidade', 'seguir o Código de Redenção',
  'seguir o Código da Vassalagem', 'ser Combalido', 'ser Covarde', 'ser Distraído',
  'ter Dupla Personalidade', 'ser Duro de Ouvido', 'estar Endividado',
  'ser um Expurgo do Pastor', 'ser um Expurgo da Ocultista', 'ser um Expurgo da Navegante',
  'ter um Fetiche', 'ser Filho do Caos', 'ter uma Fobia', 'ser Fracote', 'ser Franzino',
  'ser Hedonista', 'ser Hiperfocado', 'ser Honesto demais', 'ser Iconoclasta', 'ser Impulsivo',
  'ser Inculto', 'ser Indefeso', 'ser Indolente', 'ser Ingênuo', 'ser Matuto', 'ser Mentiroso',
  'ser Míope', 'ser Mutilado', 'ser Paranoico', 'ter um Ponto Fraco', 'ser Preguiçoso',
  'ser Procurado', 'ter um Rival', 'ser Temeroso', 'ser Tolo', 'ser Auxiliado por um Utensílio',
  'ser Vagaroso'
];

// gender define a preposição: o = "devoto do", a = "devoto da", e = "devoto de".
export const ARCONTES = [
  {
    id: 'acesso',
    name: 'Acesso',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/acesso.md'
  },
  {
    id: 'arcanista',
    name: 'Arcanista',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/arcanista.md'
  },
  {
    id: 'arrebol',
    name: 'Arrebol',
    gender: 'e',
    wiki: 'biblioteca/divindades-e-entidades/panteao/arrebol.md'
  },
  {
    id: 'artifice',
    name: 'Artífice',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/artifice.md'
  },
  {
    id: 'coletora',
    name: 'Coletora',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/coletora.md'
  },
  {
    id: 'farol',
    name: 'Farol',
    gender: 'e',
    wiki: 'biblioteca/divindades-e-entidades/panteao/farol.md'
  },
  {
    id: 'flagelador',
    name: 'Flagelador',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/flagelador.md'
  },
  {
    id: 'indomavel',
    name: 'Indomável',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/indomavel.md'
  },
  {
    id: 'jardineira',
    name: 'Jardineira',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/jardineira.md'
  },
  {
    id: 'magistrada',
    name: 'Magistrada',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/magistrada.md'
  },
  {
    id: 'menestrel',
    name: 'Menestrel',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/menestrel.md'
  },
  {
    id: 'navegante',
    name: 'Navegante',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/navegante.md'
  },
  {
    id: 'negociador',
    name: 'Negociador',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/negociador.md'
  },
  {
    id: 'ocultista',
    name: 'Ocultista',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/ocultista.md'
  },
  {
    id: 'pastor',
    name: 'Pastor',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/pastor.md'
  },
  {
    id: 'pelegrino',
    name: 'Pelegrino',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/pelegrino.md'
  },
  {
    id: 'superiora',
    name: 'Superiora',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/superiora.md'
  },
  {
    id: 'trapaceiro',
    name: 'Trapaceiro',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/trapaceiro.md'
  },
  {
    id: 'usurpador',
    name: 'Usurpador',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/usurpador.md'
  },
  {
    id: 'zelosa',
    name: 'Zelosa',
    gender: 'a',
    wiki: 'biblioteca/divindades-e-entidades/panteao/zelosa.md'
  },
  {
    id: 'panteao',
    name: 'Panteão',
    gender: 'o',
    wiki: 'biblioteca/divindades-e-entidades/panteao/panteao.md'
  }
];

// Arcontes que um druida pode seguir. Para o druida, "panteao" aparece como Natureza.
export const DRUID_ARCONTES = ['arrebol', 'coletora', 'farol', 'indomavel', 'jardineira', 'navegante', 'pastor', 'panteao'];

// Chance de uma classe não divina ter devoção quando o campo está em Aleatório (era 4:1).
export const DEVOTION_CHANCE = 0.2;
