// Dados do Gerador de Monstros. Tudo vem das tabelas da Wiki:
//   Feras e Monstros (características), Ameaças (exemplos por patamar) e Locais (onde vive e covil).
// Para mudar o gerador, edite só este arquivo. A ordem das características é a mesma da tabela
// (1d2 + 1d100): o número de cada uma é calculado pela posição.

export const WIKI = {
  feras: 'biblioteca/tabelas/aventuras/feras-e-monstros.md',
  ameacas: 'biblioteca/tabelas/aventuras/ameacas.md#feras-bestas-magicas',
  locais: 'biblioteca/tabelas/aventuras/locais.md',
  covil: 'biblioteca/tabelas/aventuras/locais.md#covil'
};

// Tabela Feras e Monstros, grupo por grupo, na ordem da tabela.
export const GROUPS = [
  {
    name: 'Tamanho',
    traits: ['Minúsculo', 'Pequeno', 'Corpulento', 'Grande', 'Colossal']
  },
  {
    name: 'Idade e raridade',
    traits: ['Raro', 'Extinto', 'Filhote', 'Maduro', 'Ancião']
  },
  {
    name: 'Natureza',
    traits: ['Ameboide', 'Vegetal', 'Floral', 'Fúngico', 'Vermicular', 'Cefalópode', 'Quilópode', 'Aquático', 'Anfíbio', 'Ofídico', 'Reptiliano', 'Sauriano', 'Dracônico', 'Aviário', 'Mamífero', 'Predador', 'Pescador', 'Carniceiro', 'Herbívoro', 'Ruminante', 'Roedor', 'Mecânico', 'Regenerativo', 'Insetoide', 'Aracnídeo', 'Felino', 'Canino', 'Símio', 'Quiróptero', 'Equino', 'Ursino', 'Simbionte', 'Parasita', 'Primitivo', 'Cetáceo']
  },
  {
    name: 'Corpo',
    traits: ['Bípede', 'Quadrúpede', 'Polípode', 'Bicéfalo', 'Bicaudal', 'Quimérico', 'Amorfo', 'Acéfalo', 'Montável', 'Esguio', 'Atarracado', 'Multiocular', 'Monocular', 'Gordo', 'Forte', 'Assimétrico', 'Inchado', 'Alongado', 'Cabeçudo', 'Ápode', 'Multibucal', 'Mirrado']
  },
  {
    name: 'Pele e forma',
    traits: ['Escamoso', 'Lanoso', 'Gosmento', 'Colorido', 'Espinhoso', 'Encouraçado', 'Carapaçado', 'Queratinado', 'Cornudo', 'Jubado', 'Malhado', 'Pintado', 'Alado', 'Tentacular', 'Barbado', 'Macrodonte', 'Deslocado', 'Camaleônico', 'Musgento', 'Luminescente', 'Peludo', 'Emplumado', 'Translúcido', 'Verrugoso', 'Marinho', 'Gelatinoso', 'Fotossintetizante', 'Lenhoso', 'Brotante', 'Pulsante', 'Antenado', 'Pegajoso', 'Fétido', 'Geométrico', 'Galhado', 'Conchiforme']
  },
  {
    name: 'Cor',
    traits: ['Negro', 'Albino', 'Vermelho', 'Rosa', 'Laranja', 'Amarelo', 'Verde', 'Turquesa', 'Azul', 'Índigo', 'Violeta', 'Marrom', 'Castanho', 'Dourado', 'Prateado', 'Acinzentado', 'Iridescente', 'Perolado']
  },
  {
    name: 'Essência',
    traits: ['Feérico', 'Celestial', 'Ínfero', 'Abissal', 'Fantasmagórico', 'Zumbi', 'Aquoso', 'Gélido', 'Terroso', 'Rochoso', 'Cristalino', 'Diamantino', 'Arenoso', 'Flamejante', 'Vulcânico', 'Etéreo', 'Elétrico', 'Tempestuoso', 'Ácido', 'Cáustico', 'Metálico', 'Venenoso', 'Peçonhento', 'Radiante', 'Sombrio', 'Extraplanar', 'Cósmico', 'Anômalo', 'Psiônico', 'Arcano', 'Amaldiçoado', 'Sagrado', 'Corrompido', 'Esquelético', 'Corrosivo', 'Onírico', 'Temporal', 'Magnético', 'Gasoso', 'Fumegante', 'Vibrante', 'Ilusório']
  },
  {
    name: 'Temperamento',
    traits: ['Amistoso', 'Pacífico', 'Arisco', 'Solitário', 'Gregário', 'Oportunista', 'Silencioso', 'Brincalhão', 'Adaptativo', 'Preguiçoso', 'Vingativo', 'Agressivo', 'Territorial', 'Curioso', 'Protetor', 'Astuto', 'Covarde', 'Domesticado', 'Fiel', 'Senciente']
  },
  {
    name: 'Movimento',
    traits: ['Escalador', 'Voador', 'Rastejante', 'Escavador', 'Nadador', 'Arbóreo', 'Cavernícola', 'Subterrâneo', 'Saltador', 'Migratório']
  },
  {
    name: 'Sentidos',
    traits: ['Canoro', 'Geolocalizador', 'Aguçado', 'Farejador', 'Ecolocalizador', 'Noturno', 'Cego']
  }
];

// Grupos em que só cabe uma característica (dois tamanhos, duas idades, duas cores).
export const EXCLUSIVE_GROUPS = ['Tamanho', 'Idade e raridade', 'Cor'];

// Pares que se contradizem. Com "Evitar contradições" ligado, um não sai junto do outro.
export const CONFLICTS = [
  ['Acéfalo', 'Bicéfalo'],
  ['Acéfalo', 'Cabeçudo'],
  ['Monocular', 'Multiocular'],
  ['Cego', 'Aguçado'],
  ['Cego', 'Multiocular'],
  ['Ápode', 'Bípede'],
  ['Ápode', 'Quadrúpede'],
  ['Ápode', 'Polípode'],
  ['Bípede', 'Quadrúpede'],
  ['Bípede', 'Polípode'],
  ['Quadrúpede', 'Polípode'],
  ['Gordo', 'Esguio'],
  ['Gordo', 'Mirrado'],
  ['Atarracado', 'Alongado'],
  ['Pacífico', 'Agressivo'],
  ['Pacífico', 'Vingativo'],
  ['Pacífico', 'Territorial'],
  ['Solitário', 'Gregário'],
  ['Covarde', 'Agressivo'],
  ['Domesticado', 'Arisco'],
  ['Domesticado', 'Primitivo'],
  ['Herbívoro', 'Predador'],
  ['Herbívoro', 'Carniceiro'],
  ['Extinto', 'Filhote']
];

export const PATAMARES = ['Iniciante', 'Veterano', 'Campeão', 'Lenda'];

// Ameaças > Feras & Bestas Mágicas: exemplos por patamar (só inspiração, não é rolagem).
export const THREAT_EXAMPLES = {
  Iniciante: 'Matilha de lobos, javali gigante, areia movediça',
  Veterano: 'Mantícora, grifo, enxame de insetos gigantes',
  Campeão: 'Hidra, serpente marinha, uma migração de bestas',
  Lenda: 'Kraken, uma besta do tamanho de uma ilha, a mãe de todas as feras de uma região'
};

// Locais onde uma fera costuma viver (os do mundo natural e o além, mais as Ruínas).
// examples: os exemplos da tabela Locais, por patamar.
// hints: características que puxam a fera para este local (peso maior quando
// "Combinar o local com as características" está ligado).
export const HABITATS = [
  {
    name: 'Ruínas',
    anchor: 'ruinas',
    examples: {
      Iniciante: ['cripta abandonada', 'torre caída', 'mina desativada'],
      Veterano: ['templo esquecido', 'castelo destruído numa guerra', 'labirinto sob uma colina'],
      Campeão: ['cidade élfica perdida', 'nave voadora caída', 'uma tumba selada há séculos'],
      Lenda: ['uma cidade engolida pelo Estilhaçar', 'as ruínas de algo anterior aos povos']
    },
    hints: ['Extinto', 'Ancião', 'Fantasmagórico', 'Zumbi', 'Esquelético', 'Mecânico', 'Amaldiçoado', 'Temporal']
  },
  {
    name: 'Planícies',
    anchor: 'planicies',
    examples: {
      Iniciante: ['fazenda isolada', 'moinho', 'vilarejo à beira da estrada'],
      Veterano: ['pradaria de manadas selvagens', 'vinhedo com um segredo', 'aldeia que fecha as portas à noite'],
      Campeão: ['estepe de um povo nômade', 'as terras de um grande senhor', 'um vale inteiro sob uma mesma vontade'],
      Lenda: ['uma planície que não aparece nos mapas', 'um campo onde o tempo não passa']
    },
    hints: ['Herbívoro', 'Ruminante', 'Equino', 'Canino', 'Gregário', 'Quadrúpede', 'Saltador', 'Roedor', 'Montável', 'Domesticado']
  },
  {
    name: 'Floresta & Pântano',
    anchor: 'floresta-pantano',
    examples: {
      Iniciante: ['bosque perto da vila', 'charco', 'trilha de caçadores'],
      Veterano: ['floresta sombria', 'mangue', 'pântano funesto'],
      Campeão: ['selva fechada', 'floresta feérica', 'uma árvore colossal'],
      Lenda: ['uma floresta que muda de lugar', 'um pântano que engoliu um reino']
    },
    hints: ['Vegetal', 'Floral', 'Fúngico', 'Musgento', 'Lenhoso', 'Arbóreo', 'Anfíbio', 'Insetoide', 'Aracnídeo', 'Símio', 'Ursino', 'Felino', 'Camaleônico', 'Feérico', 'Gosmento', 'Parasita']
  },
  {
    name: 'Alturas',
    anchor: 'alturas',
    examples: {
      Iniciante: ['colina rochosa', 'trilha de cabras', 'penhasco à beira de um rio'],
      Veterano: ['desfiladeiro', 'passagem nas montanhas', 'ninho de feras voadoras'],
      Campeão: ['pico nas nuvens', 'vulcão', 'ninho de draconautas'],
      Lenda: ['ilha flutuante', 'o lombo de uma besta voadora', 'o céu acima das nuvens']
    },
    hints: ['Voador', 'Alado', 'Aviário', 'Emplumado', 'Escalador', 'Rochoso', 'Tempestuoso', 'Elétrico', 'Vulcânico', 'Dracônico', 'Quiróptero']
  },
  {
    name: 'Terras Inóspitas',
    anchor: 'terras-inospitas',
    examples: {
      Iniciante: ['charneca seca', 'encosta nevada', 'oásis'],
      Veterano: ['dunas', 'tundra', 'estepe árida'],
      Campeão: ['coração de um grande deserto', 'geleira', 'mar de sal'],
      Lenda: ['um deserto que já foi um oceano', 'um gelo que guarda algo vivo']
    },
    hints: ['Arenoso', 'Gélido', 'Flamejante', 'Lanoso', 'Escamoso', 'Carapaçado', 'Quilópode', 'Escavador', 'Reptiliano', 'Sauriano', 'Cristalino']
  },
  {
    name: 'Mar & Costa',
    anchor: 'mar-costa',
    examples: {
      Iniciante: ['praia de pescadores', 'barco de pesca', 'gruta na falésia'],
      Veterano: ['navio mercante', 'recife traiçoeiro', 'ilha desabitada'],
      Campeão: ['navio de guerra', 'alto-mar em tempestade', 'arquipélago pirata'],
      Lenda: ['um mar revolto que não acalma', 'uma cidade no fundo do oceano']
    },
    hints: ['Aquático', 'Aquoso', 'Nadador', 'Pescador', 'Cefalópode', 'Tentacular', 'Anfíbio', 'Ameboide', 'Translúcido', 'Ofídico']
  },
  {
    name: 'Subterrâneo',
    anchor: 'subterraneo',
    examples: {
      Iniciante: ['caverna ocupada', 'porão', 'esgoto'],
      Veterano: ['mina profunda', 'rede de túneis', 'cidade anã abandonada'],
      Campeão: ['rio subterrâneo', 'cidade nas profundezas', 'um mundo sob o mundo'],
      Lenda: ['uma fenda para o vazio', 'o coração de uma montanha viva']
    },
    hints: ['Cavernícola', 'Subterrâneo', 'Escavador', 'Cego', 'Ecolocalizador', 'Geolocalizador', 'Vermicular', 'Fúngico', 'Albino', 'Luminescente', 'Terroso', 'Rochoso', 'Diamantino', 'Metálico', 'Rastejante', 'Roedor']
  },
  {
    name: 'Planar',
    anchor: 'planar',
    examples: {
      Iniciante: ['um círculo de cogumelos', 'um reflexo que mostra outro lugar'],
      Veterano: ['encruzilhada feérica', 'um Rasgo para o Plano Elemental'],
      Campeão: ['uma corte da Feéria', 'as fronteiras de Averno ou dos Elísios'],
      Lenda: ['Celestia', 'o coração de um domínio do Plano Elemental', 'o domínio de um Arconte']
    },
    hints: ['Feérico', 'Celestial', 'Ínfero', 'Abissal', 'Etéreo', 'Extraplanar', 'Cósmico', 'Anômalo', 'Onírico', 'Geométrico', 'Ilusório', 'Radiante', 'Sombrio', 'Psiônico']
  }
];

// Locais > Covil: traços do território da criatura (1d10).
export const LAIR_TRAITS = [
  ['Ocupado', 'O dono está em casa'],
  ['Vazio', 'O dono saiu, e vai voltar'],
  ['Ninho', 'Há filhotes ou ovos'],
  ['Disputado', 'Duas criaturas dividem o lugar'],
  ['Tesouro', 'O dono guarda o que juntou'],
  ['Ossário', 'Os ossos de quem veio antes'],
  ['Ferido', 'O dono está machucado e furioso'],
  ['Prisioneiros', 'Há gente viva lá dentro'],
  ['Armadilhado', 'O dono é esperto'],
  ['Adormecido', 'O dono dorme, por enquanto']
];

// Pontos fracos.
// 1) Materiais e elementos: algumas características deixam a criatura vulnerável a algo específico.
//    Quando o monstro tem uma delas, o ponto fraco sai daqui.
export const MATERIALS = {
  'Sal': 'Não cruza uma linha de sal, e o sal a queima',
  'Ferro frio': 'Ferro forjado sem fogo mágico a fere e a afasta',
  'Prata': 'A prata pura atravessa a sua proteção',
  'Fogo': 'Teme a chama e queima com facilidade',
  'Água': 'A água apaga, dissolve ou esfria o que ela é',
  'Gelo': 'O frio a deixa lenta, até endurecer',
  'Água benta': 'A água consagrada queima como ácido',
  'Luz': 'A luz forte a cega, enfraquece ou espanta',
  'Trevas': 'A escuridão profunda a enfraquece',
  'Som': 'Uma vibração certa a racha ou a desorienta',
  'Ácido': 'O ácido impede que ela se regenere',
  'Raio': 'A eletricidade corre pelo seu corpo',
  'Terra': 'Terra e pedra abafam a sua energia',
  'Vento': 'Uma ventania a dispersa'
};

// Característica -> materiais (o primeiro é o mais comum; o gerador sorteia entre eles).
export const TRAIT_WEAKNESSES = {
  'Anfíbio': ['Sal'],
  'Gosmento': ['Sal'],
  'Vermicular': ['Sal'],
  'Ameboide': ['Gelo', 'Sal'],
  'Gelatinoso': ['Gelo', 'Água'],
  'Fantasmagórico': ['Sal', 'Prata', 'Ferro frio'],
  'Feérico': ['Ferro frio', 'Sal'],
  'Extraplanar': ['Ferro frio', 'Sal'],
  'Arcano': ['Ferro frio'],
  'Amaldiçoado': ['Prata'],
  'Zumbi': ['Fogo', 'Sal', 'Água benta'],
  'Esquelético': ['Água benta', 'Luz'],
  'Corrompido': ['Água benta', 'Luz'],
  'Ínfero': ['Água benta'],
  'Abissal': ['Água benta', 'Luz'],
  'Celestial': ['Trevas'],
  'Sagrado': ['Trevas'],
  'Radiante': ['Trevas'],
  'Luminescente': ['Trevas'],
  'Sombrio': ['Luz'],
  'Noturno': ['Luz'],
  'Albino': ['Luz'],
  'Cavernícola': ['Luz'],
  'Fúngico': ['Luz', 'Sal'],
  'Gélido': ['Fogo'],
  'Vegetal': ['Fogo'],
  'Floral': ['Fogo'],
  'Lenhoso': ['Fogo'],
  'Musgento': ['Fogo'],
  'Regenerativo': ['Fogo', 'Ácido'],
  'Flamejante': ['Água'],
  'Vulcânico': ['Água', 'Gelo'],
  'Rochoso': ['Água', 'Som'],
  'Terroso': ['Água'],
  'Arenoso': ['Água'],
  'Cristalino': ['Som'],
  'Diamantino': ['Som'],
  'Mecânico': ['Água', 'Raio'],
  'Metálico': ['Raio', 'Ácido'],
  'Aquoso': ['Raio', 'Gelo'],
  'Aquático': ['Raio'],
  'Elétrico': ['Terra'],
  'Tempestuoso': ['Terra'],
  'Gasoso': ['Vento'],
  'Etéreo': ['Vento', 'Ferro frio'],
  'Ecolocalizador': ['Som']
};

// 2) Instintos: para feras sem um material específico, o ponto fraco vem do corpo e dos hábitos (1d20).
export const INSTINCTS = [
  ['Fome', 'Uma isca a distrai, ou a atrai para onde se quer'],
  ['Cria', 'Não abandona o ninho; ameaçar os ovos muda tudo'],
  ['Território', 'Não passa de uma divisa: rio, clareira, marco de pedra'],
  ['Fogo', 'Recua diante da chama'],
  ['Barulho', 'Um som alto ou agudo a desorienta'],
  ['Luz', 'A luz forte a cega ou a espanta'],
  ['Cheiro', 'Um odor a repele, ou esconde quem se cobre com ele'],
  ['Frio ou calor', 'Fica lenta fora da sua temperatura'],
  ['Água', 'Resseca longe da água, ou não sabe nadar'],
  ['Ponto do corpo', 'Uma barriga mole, um olho, uma escama solta'],
  ['Muda', 'Há uma época em que troca a pele e fica frágil'],
  ['Saciedade', 'Depois de comer, dorme pesado'],
  ['Ciclo', 'Só caça à noite, na lua cheia ou na maré baixa'],
  ['Predador', 'Teme uma criatura maior; um rastro dela basta'],
  ['Presa favorita', 'Larga tudo para perseguir uma presa específica'],
  ['Visão', 'Só enxerga o que se move'],
  ['Peso', 'Não cruza ponte, gelo fino ou chão frágil'],
  ['Fôlego', 'Ataca com fúria, mas cansa depressa'],
  ['Bando', 'Segue um líder; sem o alfa, o bando se dispersa'],
  ['Mana', 'É atraída pela magia, ou perde força perto dela']
];
