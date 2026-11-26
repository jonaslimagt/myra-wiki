// Tabelas do Gerador de Equipamentos (também usadas pelo Gerador de Aventureiros).

// Categorias de armas e objetos usadas nos padrões de equipamento.
export const WEAPON_CATEGORIES = {
  armas_leve: [
    'Açoite', 'Adaga', 'Azagaia', 'Besta Leve', 'Besta Pesada', 'Bordão', 'Boleadeira',
    'Broquel', 'Bumerangue', 'Cassetete', 'Chakram', 'Chicote', 'Cimitarra', 'Clava',
    'Escudo Leve', 'Espada Canora', 'Espada Curta', 'Espada Longa', 'Foice', 'Funda', 'Gancho',
    'Garrucha', 'Gládio', 'Katana', 'Katar', 'Kopesh', 'Lança', 'Maça', 'Maça-Estrela',
    'Maça de Guerra', 'Machadinha', 'Machado de Batalha', 'Machado de Lenha', 'Mangual',
    'Manopla', 'Neko-te', 'Nunchaku', 'Picareta', 'Pistola', 'Pistola-Punhal', 'Pistola-Tambor',
    'Porrete', 'Punhal', 'Punho de Macaco', 'Rapieira', 'Sabre', 'Soqueira', 'Shuriken',
    'Wakizashi'
  ],
  armas: [
    'Açoite', 'Adaga', 'Alabarda', 'Alfange', 'Arcabuz', 'Arco Curto', 'Arco Longo',
    'Aríete Portátil', 'Arpão', 'Azagaia', 'Bacamarte', 'Baioneta', 'Balestra', 'Bazuca',
    'Besta Dupla', 'Besta Leve', 'Besta Pesada', 'Besta de Repetição', 'Bico de Corvo', 'Bo',
    'Boleadeira', 'Bordão', 'Broquel', 'Bumerangue', 'Cassetete', 'Canhão Portátil', 'Chakram',
    'Chicote', 'Cimitarra', 'Clava', 'Corrente de Espinhos', 'Dardo e Corda', 'Escudo Leve',
    'Escudo Pesado', 'Espada Bastarda', 'Espada Canora', 'Espada Curta', 'Espada Longa',
    'Estilingue', 'Foice', 'Funda', 'Gadanho', 'Gancho', 'Garrucha', 'Gládio', 'Katana', 'Katar',
    'Kopesh', 'Lança', 'Lança-Chamas', 'Lança de Cavalaria', 'Maça', 'Maça-Estrela',
    'Maça de Guerra', 'Machadinha', 'Machado de Batalha', 'Machado de Guerra',
    'Machado de Haste', 'Machado de Lenha', 'Malho', 'Mangual', 'Manopla', 'Marrão', 'Marreta',
    'Martelo de Guerra', 'Martelo Longo', 'Martelo Meteoro', 'Montante', 'Mosquete', 'Neko-te',
    'Nunchaku', 'Picareta', 'Pique', 'Pistola', 'Pistola-Punhal', 'Pistola-Tambor', 'Porrete',
    'Punhal', 'Punho de Macaco', 'Rapieira', 'Rede', 'Sabre', 'Shuriken', 'Tacape', 'Tetsubo',
    'Wakizashi', 'Zarabatana'
  ],
  armas_melee: [
    'Açoite', 'Adaga', 'Alabarda', 'Alfange', 'Aríete Portátil', 'Baioneta', 'Bico de Corvo',
    'Bo', 'Bordão', 'Broquel', 'Cassetete', 'Chicote', 'Cimitarra', 'Clava',
    'Corrente de Espinhos', 'Escudo Leve', 'Escudo Pesado', 'Espada Bastarda', 'Espada Canora',
    'Espada Curta', 'Espada Longa', 'Foice', 'Gadanho', 'Gancho', 'Gládio', 'Katana', 'Katar',
    'Kopesh', 'Lança', 'Lança de Cavalaria', 'Maça', 'Maça-Estrela', 'Maça de Guerra',
    'Machadinha', 'Machado de Batalha', 'Machado de Guerra', 'Machado de Haste',
    'Machado de Lenha', 'Malho', 'Mangual', 'Manopla', 'Marrão', 'Marreta', 'Martelo de Guerra',
    'Martelo Longo', 'Martelo Meteoro', 'Montante', 'Neko-te', 'Nunchaku', 'Picareta', 'Pique',
    'Porrete', 'Punhal', 'Punho de Macaco', 'Rapieira', 'Sabre', 'Tacape', 'Tetsubo',
    'Wakizashi'
  ],
  armas_pesadas: [
    'Alabarda', 'Aríete Portátil', 'Baioneta', 'Bico de Corvo', 'Clava', 'Corrente de Espinhos',
    'Escudo Pesado', 'Espada Bastarda', 'Gadanho', 'Lança', 'Lança de Cavalaria',
    'Maça de Guerra', 'Machado de Guerra', 'Machado de Haste', 'Malho', 'Marreta',
    'Martelo de Guerra', 'Martelo Longo', 'Martelo Meteoro', 'Montante', 'Pique', 'Tetsubo'
  ],
  laminas: [
    'Adaga', 'Alfange', 'Cimitarra', 'Espada Bastarda', 'Espada Canora', 'Espada Curta',
    'Espada Longa', 'Foice', 'Gládio', 'Katana', 'Katar', 'Kopesh', 'Montante', 'Punhal',
    'Rapieira', 'Sabre', 'Wakizashi'
  ],
  armas_haste: [
    'Alabarda', 'Bico de Corvo', 'Lança', 'Lança de Cavalaria', 'Machado de Haste',
    'Martelo Longo', 'Pique'
  ],
  armas_exoticas: [
    'Açoite', 'Arpão', 'Balestra', 'Corrente de Espinhos', 'Chakram', 'Chicote', 'Dardo e Corda',
    'Espada Bastarda', 'Espada Canora', 'Lança de Falange', 'Katana', 'Katar', 'Kopesh',
    'Maça de Guerra', 'Machado de Haste', 'Marrão', 'Martelo Meteoro', 'Nunchaku', 'Rede',
    'Sabre', 'Wakizashi'
  ],
  armas_monge: [
    'Adaga', 'Alabarda', 'Alfange', 'Bo', 'Bordão', 'Cassetete', 'Chakram', 'Dardo e Corda',
    'Escudo Leve', 'Espada Curta', 'Foice', 'Katana', 'Katar', 'Kopesh', 'Lança', 'Maça',
    'Mangual', 'Manopla', 'Martelo Meteoro', 'Neko-te', 'Nunchaku', 'Porrete', 'Punhal',
    'Punho de Macaco', 'Sabre', 'Shuriken', 'Tetsubo', 'Wakizashi'
  ],
  armas_distancia: [
    'Adaga', 'Arcabuz', 'Arco Curto', 'Arco de Guerra', 'Arco Longo', 'Arpão', 'Azagaia',
    'Bacamarte', 'Baioneta', 'Balestra', 'Bazuca', 'Besta Dupla', 'Besta Leve', 'Besta Pesada',
    'Besta de Repetição', 'Boleadeira', 'Bumerangue', 'Canhão Portátil', 'Chakram', 'Estilingue',
    'Garrucha', 'Lança-Chamas', 'Machadinha', 'Mosquete', 'Pistola', 'Pistola-Punhal',
    'Pistola-Tambor', 'Shuriken', 'Zarabatana'
  ],
  armas_long_range: [
    'Arcabuz', 'Arco de Guerra', 'Arco Longo', 'Bacamarte', 'Baioneta', 'Balestra',
    'Besta Pesada', 'Mosquete'
  ],
  bestas: ['Besta Dupla', 'Besta Leve', 'Besta Pesada', 'Besta de Repetição'],
  armas_fogo: [
    'Arcabuz', 'Bacamarte', 'Baioneta', 'Bazuca', 'Canhão Portátil', 'Garrucha', 'Lança-Chamas',
    'Mosquete', 'Pistola', 'Pistola-Punhal', 'Pistola-Tambor'
  ],
  pistolas: ['Garrucha', 'Pistola', 'Pistola-Punhal', 'Pistola-Tambor'],
  escudos: ['Broquel', 'Escudo de Couro', 'Escudo Leve', 'Escudo Pesado', 'Escudo Torre', 'Escudo Prancha'],
  magiaequip: [
    'Amuleto', 'Cajado Mágico', 'Componentes Mágicos', 'Cristal', 'Grimório', 'Orbe',
    'Pingente Mágico', 'Relicário', 'Tomo', 'Totem', 'Varinha Mágica'
  ],
  instrumentos: [
    'Alaúde', 'Asalato', 'Banjo', 'Berimbau', 'Bongô', 'Caixa', 'Cajón', 'Cavaquinho',
    'Castanholas', 'Cigar Box Guitar', 'Clarinete', 'Contrabaixo', 'Corneta', 'Cuíca',
    'Diapasão', 'Escaleta', 'Flauta', 'Gaita', 'Gaita de Fole', 'Gizos', 'Harpa',
    'Harpa de Boca', 'Hurdy Gurdy', 'Kazoo', 'Lira', 'Maracas', 'Matraca', 'Oboé', 'Pandeiro',
    'Sanfona', 'Tambor', 'Tamborim', 'Triângulo', 'Trombeta', 'Trompa', 'Trompete', 'Viola',
    'Violino', 'Violoncelo', 'Washboard', 'Xilófone', 'Zabumba'
  ],
  oficios: [
    'Kit de Artesão', 'Kit de Alquimia', 'Kit de Alvenaria', 'Kit de Alfaiate',
    'Kit de Caligrafia', 'Kit de Carpinteiro', 'Kit de Cartografia', 'Kit de Culinária',
    'Caixa de Ferramentas', 'Kit de Ferreiro', 'Kit de Herbalismo', 'Kit de Joalheiro',
    'Kit de Pintura', 'Kit de Disfarce', 'Kit de Ladrão', 'Kit Médico', 'Equipamento de Pesca',
    'Kit de Venenos'
  ]
};

// Recipientes do inventário. article: 'um' ou 'uma'.
export const CONTAINERS = [
  { name: 'Algibeira', article: 'uma' },
  { name: 'Baú', article: 'um' },
  { name: 'Bolsa', article: 'uma' },
  { name: 'Bornal', article: 'um' },
  { name: 'Caixa', article: 'uma' },
  { name: 'Cesta', article: 'uma' },
  { name: 'Maleta', article: 'uma' },
  { name: 'Mochila', article: 'uma' },
  { name: 'Saco', article: 'um' }
];

// Itens de inventário, com o peso de cada grupo no sorteio.
// [metal], [elementos] e [bebidas] são trocados por uma opção de PLACEHOLDERS.
export const INVENTORY_GROUPS = [
  { name: 'basicItems', weight: 4, items: [
    'um ábaco', 'um frasco de água benta', 'agulha e linha', 'algemas', 'uma ampulheta',
    'uma balaclava', 'uma barraca', 'um pequeno barril de [bebidas]', 'um bloco de notas',
    'uma bússola', 'um cadeado', 'uma caneca', 'uma caneta tinteiro', 'um canivete', 'um cantil',
    'cera de lacre', 'um cobertor', 'corda', 'uma corrente', 'uma escada retrátil',
    'um saco com esferas de metal', 'um espelho', 'estacas de ferro', 'estrepes',
    'frascos de vidro vazios', 'garfo, faca e colher', 'uma garrafa de [bebidas]', 'giz',
    'grilhões', 'incenso', 'um lampião', 'uma lanterna coberta', 'lápis de carvão', 'livros',
    'uma luneta', 'uma lupa', 'um martelo', 'uma marreta', 'uma navalha', 'um odre',
    'um frasco de óleo', 'uma pá', 'um pé de cabra', 'uma pederneira', 'uma pena',
    'folhas de pergaminho', 'pitóns de escalada', 'um pote', 'uma barra de sabão',
    'um saco de dormir', 'sacos de lona', 'sino', 'tinta', 'uma toalha', 'tochas',
    'uma vara de madeira', 'velas'
  ] },
  { name: 'food', weight: 2, items: [
    'um frasco de azeite', 'bacon', 'biscoito velho', 'biscoitos', 'bolinhos', 'carne seca',
    'castanhas', 'chips de batata', 'chips de cenoura', 'um pote de farinha', 'frutas secas',
    'geleia', 'legumes em conserva', 'pão', 'pão duro', 'peixe enlatado', 'presunto', 'queijo',
    'tempeiros', 'um frasco de vinagre'
  ] },
  { name: 'games', weight: 1, items: [
    'um conjunto de peças de dominó', 'um baralho de cartas comum',
    'um baralho de cartas de tarô', 'um conjunto de dados', 'um par de dados',
    'uma moeda de pôquer', 'um jogo de xadrez', 'um jogo de gamão',
    'um conjunto de peças de arquixadrez'
  ] },
  { name: 'trinkets', weight: 1, items: [
    'uma agulha', 'um anel de [metal]', 'um apito', 'um pequeno autômato quebrado',
    'um par de brincos', 'um brinquedo velho', 'um broche', 'um caleidoscópio',
    'uma caixinha de madeira', 'uma caixinha de música', 'um camafeu', 'uma carta antiga',
    'uma carta de baralho', 'uma chave', 'um chapéu', 'um colar de joias', 'uma concha marinha',
    'um convite', 'um pequenino crânio de [metal]', 'um cristal', 'um dado de osso',
    'um dente de uma fera desconhecida', 'um desenho velho', 'um diário', 'um disco de [metal]',
    'um distintivo', 'um documento velho', 'uma empunhadura de espada quebrada',
    'engrenagens soltas', 'uma escama de uma fera desconhecida', 'um escaravelho de [metal]',
    'uma esfera de [metal]', 'um velho estandarte', 'uma estatueta', 'uma flecha',
    'um fragmento de pedra', 'um frasco de bolhinhas de sabão',
    'um frasco com um estranho pó colorido', 'um frasco de perfume', 'uma gema brilhante',
    'uma gema elemental de [elementos]', 'um lenço', 'um leque', 'um par de luvas',
    'uma maçaneta quebrada', 'uma máscara', 'um mapa', 'uma medalha desconhecida',
    'moedas antigas', 'uma mola', 'um monóculo', 'um par de óculos com lentes coloridas',
    'um olho de vidro', 'um pé de coelho', 'uma peça de arquixadrez',
    'uma pena de uma fera desconhecida', 'uma pistola quebrada', 'um sinete',
    'um talher de [metal]', 'um trevo de quatro folhas'
  ] },
  { name: 'clothing', weight: 1, items: [
    'Robe de Arcanista', 'Roupas Camufladas', 'Roupas da Corte', 'Avental de Cozinheiro',
    'Kit de Fantasias', 'Roupas de Frio', 'Traje Furtivo', 'Roupas de Marinheiro',
    'Roupas de Plebeu', 'Pijamas', 'Roupas de Viajante', 'Túnicas de Sacerdote', 'Trapos',
    'Uniforme Militar'
  ] },
  { name: 'tools', weight: 1, items: [
    'Kit de Artesão', 'Kit de Alquimia', 'Kit de Alvenaria', 'Kit de Alfaiate',
    'Kit de Caligrafia', 'Kit de Carpinteiro', 'Kit de Cartografia', 'Kit de Culinária',
    'Caixa de Ferramentas', 'Kit de Ferreiro', 'Kit de Herbalismo', 'Kit de Joalheiro',
    'Kit de Pintura', 'Kit de Disfarce', 'Kit de Ladrão', 'Kit Médico', 'Equipamento de Pesca',
    'Kit de Venenos'
  ] }
];

export const PLACEHOLDERS = {
  metal: [
    'aço', 'adamante', 'bronze', 'cobre', 'estanho', 'ferro', 'latão', 'mithril', 'oricalco',
    'ouro', 'platina', 'prata'
  ],
  elementos: ['fogo', 'água', 'terra', 'ar', 'luz', 'trevas'],
  bebidas: [
    'aguardente', 'cerveja', 'cerveja preta', 'conhaque', 'hidromel', 'licor de frutas', 'rum',
    'vinho'
  ]
};

// Dinheiro inicial. value = quanto vale uma moeda em Florins de Prata.
// Nobres sempre recebem Liras; as outras classes sorteiam pela coluna weight.
export const MONEY = {
  noble: { singular: 'Lira de Platina', plural: 'Liras de Platina', value: 100, min: 1, max: 4 },
  common: [
    { weight: 1, singular: 'Peso de Cobre', plural: 'Pesos de Cobre', value: 0.1, min: 60, max: 180 },
    { weight: 4, singular: 'Florim de Prata', plural: 'Florins de Prata', value: 1, min: 12, max: 24 },
    { weight: 1, singular: 'Dobrão de Ouro', plural: 'Dobrões de Ouro', value: 10, min: 2, max: 4 }
  ]
};

// Padrões de equipamento. Cada linha é um sorteio possível.
// Marcações:
//   {categoria}        um item da categoria, com artigo ("uma Adaga")
//   {categoria x2}     dois itens diferentes da categoria, ligados por "e"
//   {-categoria}       um item da categoria, sem artigo
//   {=A|B|C}           uma das opções, com artigo
//   {-A|B|C}           uma das opções, sem artigo
// Para dar mais chance a uma linha, use [peso, 'texto'], por exemplo [9, 'usando {magiaequip}'].
export const EQUIPMENT_PATTERNS = {
  arcanista: [
    [9, 'usando {magiaequip}'],
    'usando {armas}'
  ],
  artifice: [
    'usando um {-oficios} e {armas}',
    'usando {armas_leve} em cada mão',
    'usando {armas x2}',
    'usando {armas_pesadas}',
    'usando {armas_fogo}',
    'usando {armas} e {escudos}',
    'usando {armas_fogo} e {armas}'
  ],
  atirador: [
    'usando {pistolas} em cada mão',
    'usando {pistolas} e {laminas}',
    'usando {armas_fogo}',
    'usando {armas_fogo} e {armas}',
    'usando {bestas} e {armas}'
  ],
  barbaro: [
    'usando {armas_leve} em cada mão',
    'usando {armas_leve x2}',
    'usando {armas x2}',
    'usando {armas}',
    'usando {armas_pesadas}',
    'usando {armas_exoticas}',
    'usando {armas} e {escudos}',
    'usando {armas_pesadas} e {armas_leve}'
  ],
  bardo: [
    'usando {instrumentos x2}',
    'usando {instrumentos} e {armas}',
    'usando {instrumentos} e uma Espada Canora',
    'usando {instrumentos} e {magiaequip}'
  ],
  cavaleiro: [
    'usando {armas_melee}',
    'usando {armas_pesadas}',
    'usando {armas_melee x2}',
    'usando {armas_melee} e {armas}',
    'usando {armas_melee} e {escudos}'
  ],
  combat: [
    'usando {armas_leve} em cada mão',
    'usando {armas_leve x2}',
    'usando {armas x2}',
    'usando {armas}',
    'usando {armas} e {escudos}'
  ],
  divino: [
    'usando {armas_leve} em cada mão',
    'usando {armas_leve x2}',
    'usando {armas x2}',
    'usando {armas}',
    'usando {armas} e {escudos}',
    'usando um Símbolo Sagrado e {armas}',
    'usando a arma favorita do seu Arconte'
  ],
  druida: [
    'usando {armas_leve} em cada mão',
    'usando {armas_leve x2}',
    'usando {armas x2}',
    'usando {armas}',
    'usando {armas} e {escudos}',
    'usando {magiaequip}',
    'não usando nenhuma arma',
    'usando armas naturais',
    'usando um {-Kit de Alquimia|Kit de Herbalismo|Kit Médico|Kit de Venenos} e {magiaequip}'
  ],
  ladino: [
    'usando {armas_leve} em cada mão',
    'usando {armas_leve x2}',
    'usando {armas x2}',
    'usando {armas}',
    'usando uma Adaga e {armas}',
    'usando uma Shuriken e {armas}',
    'usando um Kit de Ladrão e {armas}',
    'usando um Kit de Ladrão e {armas_leve}'
  ],
  lutador: [
    'usando Manoplas',
    'usando um Punho de Macaco',
    'usando Soqueiras',
    'usando Tatuagens Místicas',
    'usando armas improvisadas',
    'não usando nenhuma arma'
  ],
  mistico: [
    'usando {armas_leve} em cada mão',
    'usando {armas_leve x2}',
    'usando {armas x2}',
    'usando {armas}',
    'usando {armas} e {magiaequip}',
    'usando {armas} e {escudos}',
    'usando Manoplas'
  ],
  patrulheiro: [
    'usando {armas_leve} em cada mão',
    'usando {armas_leve x2}',
    'usando {armas x2}',
    'usando {armas_distancia}',
    'usando {armas_long_range}',
    'usando {armas}',
    'usando {armas_exoticas}',
    'usando {armas} e {escudos}'
  ],
  generic: [
    'usando {armas}',
    'usando {armas x2}',
    'usando {armas} e {escudos}'
  ],

  // Padrões próprios de arquétipos (veja o campo equipment em dados/classes.js)
  alquimista: [
    'usando um Kit de Alquimia e {armas}',
    'usando um {-Kit de Alquimia|Kit de Herbalismo|Kit Médico|Kit de Venenos} e {armas_leve}',
    'usando um {-Kit de Alquimia|Kit de Herbalismo|Kit Médico|Kit de Venenos} e {armas}'
  ],
  canhoneiro: [
    'usando {=Canhão Portátil|Balestra|Bazuca} e um Kit de Alquimia',
    'usando {=Canhão Portátil|Balestra|Bazuca} e Frascos de Fogo Alquímico',
    [2, 'usando {=Canhão Portátil|Balestra|Bazuca} e {=Kit de Alquimia|Kit de Ferreiro|Caixa de Ferramentas}']
  ],
  medico: [
    'usando um Kit Médico e {armas}',
    'usando um Kit Médico e {armas_leve}',
    'usando um Kit Médico e {escudos}',
    'usando um {-Kit de Alquimia|Kit de Herbalismo|Kit Médico} e {armas}'
  ],
  'franco-atirador': [
    'usando {armas_long_range}',
    'usando {armas_long_range} e {armas_leve}',
    'usando {armas_long_range} e {pistolas}'
  ],
  magiatirador: [
    'usando {armas_fogo} e {magiaequip}',
    'usando {pistolas} e {magiaequip}',
    'usando {armas_long_range} e {magiaequip}',
    'usando {armas_distancia} e {magiaequip}'
  ],
  mosqueteiro: [
    'usando {pistolas} e {laminas}',
    'usando {armas_fogo} e {laminas}',
    'usando {bestas} e {laminas}',
    'usando {armas_fogo} e {armas_leve}'
  ],
  ginete: [
    'usando uma Lança de Cavalaria e {armas_leve}',
    'usando uma Lança de Cavalaria e {armas}',
    'usando uma Lança de Cavalaria e {escudos}'
  ],
  samurai: [
    'usando uma Katana e {armas_leve}',
    'usando uma Katana e {armas}',
    'usando uma Katana e uma Wakizashi',
    'usando uma Katana e um Arco Curto'
  ],
  frade: [
    'usando um Símbolo Sagrado e {magiaequip}',
    'usando {armas_leve} e {magiaequip}',
    'usando a arma favorita de seu Arconte e {magiaequip}'
  ],
  arqueiro: [
    'usando {armas_distancia}',
    'usando {armas_long_range}',
    'usando {bestas}',
    'usando {armas_distancia} e {armas_leve}'
  ],
  duelista: [
    'usando {laminas} em cada mão',
    'usando {laminas} e {armas_leve}',
    'usando {laminas} e {escudos}'
  ],
  lanceiro: [
    'usando {armas_haste}',
    'usando {armas_haste} e {armas_leve}',
    'usando {armas_haste} e {escudos}'
  ],
  assassino: [
    'usando {laminas} em cada mão',
    'usando {laminas} e um {-Kit de Disfarces|Kit de Ladrão|Kit de Venenos}',
    'usando {laminas} e {armas_leve}',
    'usando {laminas} e {armas_distancia}',
    'usando {armas_distancia} e um {-Kit de Disfarces|Kit de Ladrão|Kit de Venenos}'
  ],
  envenenador: [
    'usando {laminas} e um Kit de Venenos',
    'usando {laminas} e um {-Kit de Alquimia|Kit de Herbalismo|Kit de Venenos}',
    'usando {armas_distancia} e um Kit de Venenos',
    'usando {armas_distancia} e um {-Kit de Alquimia|Kit de Herbalismo|Kit de Venenos}',
    'usando {armas_leve} e um Kit de Venenos',
    'usando {armas_leve} e um {-Kit de Alquimia|Kit de Herbalismo|Kit de Venenos}'
  ],
  espiao: [
    'usando {armas_leve} e um {-Kit de Disfarces|Kit de Ladrão}',
    'usando {armas_distancia} e um {-Kit de Disfarces|Kit de Ladrão}',
    'usando {laminas} e um {-Kit de Disfarces|Kit de Ladrão}'
  ],
  monge: [
    'usando {armas_monge}',
    'usando {armas_monge x2}',
    'usando {-Manoplas|Soqueiras|um Punho de Macaco|Tatuagens Místicas}',
    'usando armas improvisadas',
    'não usando nenhuma arma'
  ],
  pugilista: [
    [4, 'usando {-Manoplas|Soqueiras|Tatuagens Místicas}'],
    'não usando nenhuma arma'
  ]
};
