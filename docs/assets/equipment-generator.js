// ================ GERADOR UNIFICADO DE EQUIPAMENTO E INVENTÁRIO ================
/**
 * Myra T20 Unified Generator - Equipamento + Inventário
 * @version 3.0 - Sistema Unificado
 */

console.log('🎒⚔️ Loading Unified Equipment & Inventory Generator...');

// ================ DADOS COMPLETOS ================
const UnifiedEquipmentData = {
    // Classes do sistema
    classes: {
        'arcanista': { name: 'Arcanista', pattern: 'arcanista' },
        'artifice': { name: 'Artifice', pattern: 'artifice' },
        'atirador': { name: 'Atirador', pattern: 'atirador' },
        'bardo': { name: 'Bardo', pattern: 'bardo' },
        'bárbaro': { name: 'Bárbaro', pattern: 'barbaro' },
        'cavaleiro': { name: 'Cavaleiro', pattern: 'cavaleiro' },
        'clérigo': { name: 'Clérigo', pattern: 'divino' },
        'druida': { name: 'Druida', pattern: 'druida' },
        'guerreiro': { name: 'Guerreiro', pattern: 'combat' },
        'ladino': { name: 'Ladino', pattern: 'ladino' },
        'lutador': { name: 'Lutador', pattern: 'lutador' },
        'místico': { name: 'Místico', pattern: 'mistico' },
        'nobre': { name: 'Nobre', pattern: 'combat' },
        'patrulheiro': { name: 'Patrulheiro', pattern: 'patrulheiro' },
        'aventureiro': { name: 'Aventureiro', pattern: 'generic' }
    },

    classArchetypes: {
        'arcanista': ['Bruxo', 'Feiticeiro', 'Invocador', 'Mago', 'Pactuado'],
        'artifice': ['Alquimista', 'Canhoneiro', 'Engenheiro', 'Ferreiro de Batalha', 'Médico', 'Piloto'],
        'atirador': ['Bucaneiro', 'Franco-Atirador', 'Magiatirador', 'Mosqueteiro', 'Pistoleiro'],
        'bárbaro': ['Abominação', 'Berserker', 'Colosso', 'Conquistador', 'Gladiador', 'Tempestuoso', 'Totêmico'],
        'bardo': ['Apostador', 'Bailarino', 'Bufão', 'Ilusionista', 'Menestrel', 'Trovador'],
        'cavaleiro': ['Campeão', 'Carrasco', 'Ginete', 'Paladino', 'Quebrador de Votos', 'Samurai', 'Sentinela'],
        'clérigo': ['Capelão', 'Frade', 'Inquisidor', 'Mártir', 'Oráculo'],
        'druida': ['Animalista', 'Elementalista', 'Fungimante', 'Herbalista', 'Xamã'],
        'guerreiro': ['Arqueiro', 'Duelista', 'Encouraçado', 'Homem de Armas', 'Lanceiro', 'Mestre de Batalha', 'Virtuoso'],
        'ladino': ['Assassino', 'Detetive', 'Envenenador', 'Espião', 'Ladrão', 'Partisano', 'Trapaceiro'],
        'lutador': ['Brigão', 'Dobrador', 'Imobilizador', 'Mestre Bêbado', 'Monge', 'Pugilista'],
        'místico': ['Avatar', 'Eco', 'Lâmina Arcana', 'Lâmina Amaldiçoada', 'Psiônico', 'Rúnico'],
        'nobre': ['Aristocrata', 'Carteador', 'Comandante', 'Mafioso', 'Mercador'],
        'patrulheiro': ['Anátema', 'Caçador', 'Caçador de Recompensas', 'Falcoeiro', 'Guardião', 'Treinador']
    },

    // Categorias de armas para equipamento
    weaponCategories: {
        'armas_leve': [
            'Açoite', 'Adaga', 'Azagaia', 'Besta Leve', 'Besta Pesada', 'Bordão',
            'Boleadeira', 'Broquel', 'Bumerangue', 'Cassetete', 'Chakram', 'Chicote',
            'Cimitarra', 'Clava', 'Escudo Leve', 'Espada Canora', 'Espada Curta',
            'Espada Longa', 'Foice', 'Funda', 'Gancho', 'Garrucha', 'Gládio', 'Katana',
            'Katar', 'Kopesh', 'Lança', 'Maça', 'Maça-Estrela', 'Maça de Guerra',
            'Machadinha', 'Machado de Batalha', 'Machado de Lenha', 'Mangual',
            'Manopla', 'Neko-te', 'Nunchaku', 'Picareta', 'Pistola', 'Pistola-Punhal',
            'Pistola-Tambor', 'Porrete', 'Punhal', 'Punho de Macaco', 'Rapieira',
            'Sabre', 'Soqueira', 'Shuriken', 'Wakizashi'
        ],

        'armas': [
            'Açoite', 'Adaga', 'Alabarda', 'Alfange', 'Arcabuz', 'Arco Curto',
            'Arco Longo', 'Aríete Portátil', 'Arpão', 'Azagaia', 'Bacamarte', 'Baioneta',
            'Balestra', 'Bazuca', 'Besta Dupla', 'Besta Leve', 'Besta Pesada',
            'Besta de Repetição', 'Bico de Corvo', 'Bo', 'Boleadeira', 'Bordão', 'Broquel',
            'Bumerangue', 'Cassetete', 'Canhão Portátil', 'Chakram', 'Chicote', 'Cimitarra',
            'Clava', 'Corrente de Espinhos', 'Dardo e Corda', 'Escudo Leve', 'Escudo Pesado',
            'Espada Bastarda', 'Espada Canora', 'Espada Curta', 'Espada Longa',
            'Estilingue', 'Foice', 'Funda', 'Gadanho', 'Gancho', 'Garrucha',
            'Gládio', 'Katana', 'Katar', 'Kopesh', 'Lança', 'Lança-Chamas',
            'Lança de Cavalaria', 'Maça', 'Maça-Estrela', 'Maça de Guerra', 'Machadinha',
            'Machado de Batalha', 'Machado de Guerra', 'Machado de Haste', 'Machado de Lenha',
            'Malho', 'Mangual', 'Manopla', 'Marrão', 'Marreta', 'Martelo de Guerra',
            'Martelo Longo', 'Martelo Meteoro', 'Montante', 'Mosquete', 'Neko-te',
            'Nunchaku', 'Picareta', 'Pique', 'Pistola', 'Pistola-Punhal', 'Pistola-Tambor',
            'Porrete', 'Punhal', 'Punho de Macaco', 'Rapieira', 'Rede', 'Sabre',
            'Shuriken', 'Tacape', 'Tetsubo', 'Wakizashi', 'Zarabatana'
        ],

        'armas_melee': [
            'Açoite', 'Adaga', 'Alabarda', 'Alfange', 'Aríete Portátil', 'Baioneta',
            'Bico de Corvo', 'Bo', 'Bordão', 'Broquel', 'Cassetete', 'Chicote', 'Cimitarra',
            'Clava', 'Corrente de Espinhos', 'Escudo Leve', 'Escudo Pesado', 'Espada Bastarda',
            'Espada Canora', 'Espada Curta', 'Espada Longa', 'Foice', 'Gadanho',
            'Gancho', 'Gládio', 'Katana', 'Katar', 'Kopesh', 'Lança', 'Lança de Cavalaria',
            'Maça', 'Maça-Estrela', 'Maça de Guerra', 'Machadinha', 'Machado de Batalha',
            'Machado de Guerra', 'Machado de Haste', 'Machado de Lenha', 'Malho',
            'Mangual', 'Manopla', 'Marrão', 'Marreta', 'Martelo de Guerra',
            'Martelo Longo', 'Martelo Meteoro', 'Montante', 'Neko-te', 'Nunchaku',
            'Picareta', 'Pique', 'Porrete', 'Punhal', 'Punho de Macaco', 'Rapieira',
            'Sabre', 'Tacape', 'Tetsubo', 'Wakizashi'
        ],

        'armas_pesadas': [
            'Alabarda', 'Aríete Portátil', 'Baioneta', 'Bico de Corvo', 'Clava',
            'Corrente de Espinhos', 'Escudo Pesado', 'Espada Bastarda', 'Gadanho', 'Lança',
            'Lança de Cavalaria', 'Maça de Guerra', 'Machado de Guerra', 'Machado de Haste',
            'Malho', 'Marreta', 'Martelo de Guerra', 'Martelo Longo', 'Martelo Meteoro',
            'Montante', 'Pique', 'Tetsubo'
        ],

        'laminas': [
            'Adaga', 'Alfange', 'Cimitarra', 'Espada Bastarda', 'Espada Canora',
            'Espada Curta', 'Espada Longa', 'Foice', 'Gládio', 'Katana', 'Katar',
            'Kopesh', 'Montante', 'Punhal', 'Rapieira', 'Sabre', 'Wakizashi'
        ],

        'armas_haste': [
            'Alabarda', 'Bico de Corvo', 'Lança', 'Lança de Cavalaria', 'Machado de Haste',
            'Martelo Longo', 'Pique'
        ],

        'armas_exoticas': [
            'Açoite', 'Arpão', 'Balestra', 'Corrente de Espinhos', 'Chakram', 'Chicote',
            'Dardo e Corda', 'Espada Bastarda', 'Espada Canora', 'Lança de Falange',
            'Katana', 'Katar', 'Kopesh', 'Maça de Guerra', 'Machado de Haste',
            'Marrão', 'Martelo Meteoro', 'Nunchaku', 'Rede', 'Sabre', 'Wakizashi'
        ],

        'armas_monge': [
            'Adaga', 'Alabarda', 'Alfange', 'Bo', 'Bordão', 'Cassetete', 'Chakram',
            'Dardo e Corda', 'Escudo Leve', 'Espada Curta', 'Foice', 'Katana', 'Katar',
            'Kopesh', 'Lança', 'Maça', 'Mangual', 'Manopla', 'Martelo Meteoro', 'Neko-te',
            'Nunchaku', 'Porrete', 'Punhal', 'Punho de Macaco', 'Sabre', 'Shuriken', 'Tetsubo',
            'Wakizashi'
        ],

        'armas_distancia': [
            'Adaga', 'Arcabuz', 'Arco Curto', 'Arco de Guerra', 'Arco Longo',
            'Arpão', 'Azagaia', 'Bacamarte', 'Baioneta', 'Balestra', 'Bazuca',
            'Besta Dupla', 'Besta Leve', 'Besta Pesada', 'Besta de Repetição',
            'Boleadeira', 'Bumerangue', 'Canhão Portátil', 'Chakram', 'Estilingue',
            'Garrucha', 'Lança-Chamas', 'Machadinha', 'Mosquete', 'Pistola',
            'Pistola-Punhal', 'Pistola-Tambor', 'Shuriken', 'Zarabatana'
        ],

        'armas_long_range': [
            'Arcabuz', 'Arco de Guerra', 'Arco Longo', 'Bacamarte', 'Baioneta',
            'Balestra', 'Besta Pesada', 'Mosquete'
        ],

        'bestas': [
            'Besta Dupla', 'Besta Leve', 'Besta Pesada', 'Besta de Repetição'
        ],

        'armas_fogo': [
            'Arcabuz', 'Bacamarte', 'Baioneta', 'Bazuca', 'Canhão Portátil',
            'Garrucha', 'Lança-Chamas', 'Mosquete', 'Pistola', 'Pistola-Punhal',
            'Pistola-Tambor'
        ],

        'pistolas': [
            'Garrucha', 'Pistola', 'Pistola-Punhal', 'Pistola-Tambor'
        ],

        'escudos': [
            'Broquel', 'Escudo de Couro', 'Escudo Leve', 'Escudo Pesado',
            'Escudo Torre', 'Escudo Prancha'
        ],

        'magiaequip': [
            'Amuleto', 'Cajado Mágico', 'Componentes Mágicos', 'Cristal',
            'Grimório', 'Orbe', 'Pingente Mágico', 'Relicário', 'Tomo',
            'Totem', 'Varinha Mágica'
        ],

        'instrumentos': [
            'Alaúde', 'Asalato', 'Banjo', 'Berimbau', 'Bongô', 'Caixa', 'Cajón',
            'Cavaquinho', 'Castanholas', 'Cigar Box Guitar', 'Clarinete', 'Contrabaixo',
            'Corneta', 'Cuíca', 'Diapasão', 'Escaleta', 'Flauta', 'Gaita',
            'Gaita de Fole', 'Gizos', 'Harpa', 'Harpa de Boca', 'Hurdy Gurdy',
            'Kazoo', 'Lira', 'Maracas', 'Matraca', 'Oboé', 'Pandeiro', 'Sanfona',
            'Tambor', 'Tamborim', 'Triângulo', 'Trombeta', 'Trompa', 'Trompete',
            'Viola', 'Violino', 'Violoncelo', 'Washboard', 'Xilófone', 'Zabumba'
        ],

        'oficios': [
            'Kit de Artesão', 'Kit de Alquimia', 'Kit de Alvenaria', 'Kit de Alfaiate',
            'Kit de Caligrafia', 'Kit de Carpinteiro', 'Kit de Cartografia', 'Kit de Culinária',
            'Caixa de Ferramentas', 'Kit de Ferreiro', 'Kit de Herbalismo', 'Kit de Joalheiro',
            'Kit de Pintura', 'Kit de Disfarce', 'Kit de Ladrão', 'Kit Médico',
            'Equipamento de Pesca', 'Kit de Venenos'
        ]
    },

    // Dados para inventário
    containers: [
        'Algibeira', 'Baú', 'Bolsa', 'Bornal', 'Caixa', 'Cesta', 'Maleta',
        'Mochila', 'Saco'
    ],

    inventoryItems: {
        basicItems: [
            'um ábaco', 'um frasco de água benta', 'agulha e linha', 'algemas', 'uma ampulheta',
            'uma balaclava', 'uma barraca', 'um pequeno barril de [bebidas]',
            'um bloco de notas', 'uma bússola', 'um cadeado', 'uma caneca',
            'uma caneta tinteiro', 'um canivete', 'um cantil', 'cera de lacre', 'um cobertor',
            'corda', 'uma corrente', 'uma escada retrátil', 'um saco com esferas de metal',
            'um espelho', 'estacas de ferro', 'estrepes', 'frascos de vidro vazios',
            'garfo, faca e colher', 'uma garrafa de [bebidas]', 'giz', 'grilhões',
            'incenso', 'um lampião', 'uma lanterna coberta', 'lápis de carvão', 'livros',
            'uma luneta', 'uma lupa', 'um martelo', 'uma marreta', 'uma navalha', 'um odre',
            'um frasco de óleo', 'uma pá', 'um pé de cabra', 'uma pederneira', 'uma pena',
            'folhas de pergaminho', 'pitóns de escalada', 'um pote', 'uma barra de sabão',
            'um saco de dormir', 'sacos de lona', 'sino', 'tinta', 'uma toalha', 'tochas',
            'uma vara de madeira', 'velas'
        ],

        food: [
            'um frasco de azeite', 'bacon', 'biscoito velho', 'biscoitos',
            'bolinhos', 'carne seca', 'castanhas', 'chips de batata',
            'chips de cenoura', 'um pote de farinha', 'frutas secas', 'geleia',
            'legumes em conserva', 'pão', 'pão duro', 'peixe enlatado',
            'presunto', 'queijo', 'tempeiros', 'um frasco de vinagre'
        ],

        games: [
            'um conjunto de peças de dominó', 'um baralho de cartas comum',
            'um baralho de cartas de tarô', 'um conjunto de dados', 'um par de dados',
            'uma moeda de pôquer', 'um jogo de xadrez', 'um jogo de gamão',
            'um conjunto de peças de arquixadrez'
        ],

        trickets: [
            'uma agulha', 'um anel de [metal]', 'um apito', 'um pequeno autômato quebrado',
            'um par de brincos', 'um brinquedo velho', 'um broche', 'um caleidoscópio',
            'uma caixinha de madeira', 'uma caixinha de música', 'um camafeu',
            'uma carta antiga', 'uma carta de baralho', 'uma chave', 'um chapéu',
            'um colar de joias', 'uma concha marinha', 'um convite', 'um pequenino crânio de [metal]',
            'um cristal', 'um dado de osso', 'um dente de uma fera desconhecida', 'um desenho velho',
            'um diário', 'um disco de [metal]', 'um distintivo', 'um documento velho',
            'uma empunhadura de espada quebrada', 'engrenagens soltas',
            'uma escama de uma fera desconhecida', 'um escaravelho de [metal]',
            'uma esfera de [metal]', 'um velho estandarte', 'uma estatueta',
            'uma flecha', 'um fragmento de pedra', 'um frasco de bolhinhas de sabão',
            'um frasco com um estranho pó colorido', 'um frasco de perfume',
            'uma gema brilhante', 'uma gema elemental de [elementos]', 'um lenço',
            'um leque', 'um par de luvas', 'uma maçaneta quebrada', 'uma máscara',
            'um mapa', 'uma medalha desconhecida', 'moedas antigas', 'uma mola', 'um monóculo',
            'um par de óculos com lentes coloridas', 'um olho de vidro',
            'um pé de coelho', 'uma peça de arquixadrez', 'uma pena de uma fera desconhecida',
            'uma pistola quebrada', 'um sinete', 'um talher de [metal]', 'um trevo de quatro folhas'
        ],
    },

    clothing: [
        'Robe de Arcanista', 'Roupas Camufladas', 'Roupas da Corte', 'Avental de Cozinheiro',
        'Kit de Fantasias', 'Roupas de Frio', 'Traje Furtivo', 'Roupas de Marinheiro',
        'Roupas de Plebeu', 'Pijamas', 'Roupas de Viajante', 'Túnicas de Sacerdote', 'Trapos',
        'Uniforme Militar'
    ],

    tools: [
        'Kit de Artesão', 'Kit de Alquimia', 'Kit de Alvenaria', 'Kit de Alfaiate',
        'Kit de Caligrafia', 'Kit de Carpinteiro', 'Kit de Cartografia', 'Kit de Culinária',
        'Caixa de Ferramentas', 'Kit de Ferreiro', 'Kit de Herbalismo', 'Kit de Joalheiro',
        'Kit de Pintura', 'Kit de Disfarce', 'Kit de Ladrão', 'Kit Médico',
        'Equipamento de Pesca', 'Kit de Venenos'
    ],

    archetypePatterns: {
        'alquimista': [
            (gen) => `usando um Kit de Alquimia e ${gen.getWithArticle(gen.selectFrom('armas'))}`,
            (gen) => `usando um ${gen.getRandomItem(['Kit de Alquimia', 'Kit de Herbalismo', 'Kit Médico', 'Kit de Venenos'])} 
            e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`,
            (gen) => `usando um ${gen.getRandomItem(['Kit de Alquimia', 'Kit de Herbalismo', 'Kit Médico', 'Kit de Venenos'])} 
            e ${gen.getWithArticle(gen.selectFrom('armas'))}`
        ],

        'canhoneiro': [
            (gen) => `usando  ${gen.getWithArticle(gen.getRandomItem(['Canhão Portátil', 'Balestra', 'Bazuca']))}
            e um Kit de Alquimia`,
            (gen) => `usando  ${gen.getWithArticle(gen.getRandomItem(['Canhão Portátil', 'Balestra', 'Bazuca']))}
            e Frascos de Fogo Alquímico`,
            (gen) => `usando  ${gen.getWithArticle(gen.getRandomItem(['Canhão Portátil', 'Balestra', 'Bazuca']))}
            e ${gen.getWithArticle(gen.getRandomItem(['Kit de Alquimia', 'Kit de Ferreiro', 'Caixa de Ferramentas']))}`,
            (gen) => `usando  ${gen.getWithArticle(gen.getRandomItem(['Canhão Portátil', 'Balestra', 'Bazuca']))}
            e ${gen.getWithArticle(gen.getRandomItem(['Kit de Alquimia', 'Kit de Ferreiro', 'Caixa de Ferramentas']))}`
        ],

        'medico': [
            (gen) => `usando um Kit Médico e ${gen.getWithArticle(gen.selectFrom('armas'))}`,
            (gen) => `usando um Kit Médico e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`,
            (gen) => `usando um Kit Médico e ${gen.getWithArticle(gen.selectFrom('escudos'))}`,
            (gen) => `usando um ${gen.getRandomItem(['Kit de Alquimia', 'Kit de Herbalismo', 'Kit Médico'])} 
            e ${gen.getWithArticle(gen.selectFrom('armas'))}`
        ],

        'franco-atirador': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_long_range'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_long_range'))} 
            e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_long_range'))} 
            e ${gen.getWithArticle(gen.selectFrom('pistolas'))}`,
        ],

        'magiatirador': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_fogo'))} 
            e ${gen.getWithArticle(gen.selectFrom('magiaequip'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('pistolas'))} 
            e ${gen.getWithArticle(gen.selectFrom('magiaequip'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_long_range'))} 
            e ${gen.getWithArticle(gen.selectFrom('magiaequip'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_distancia'))} 
            e ${gen.getWithArticle(gen.selectFrom('magiaequip'))}`
        ],

        'mosqueteiro': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('pistolas'))}
            e ${gen.getWithArticle(gen.selectFrom('laminas'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_fogo'))}
            e ${gen.getWithArticle(gen.selectFrom('laminas'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('bestas'))}
            e ${gen.getWithArticle(gen.selectFrom('laminas'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_fogo'))}
            e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`
        ],

        'ginete': [
            (gen) => `usando uma Lança de Cavalaria e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`,
            (gen) => `usando uma Lança de Cavalaria e ${gen.getWithArticle(gen.selectFrom('armas'))}`,
            (gen) => `usando uma Lança de Cavalaria e ${gen.getWithArticle(gen.selectFrom('escudos'))}`
        ],

        'samurai': [
            (gen) => `usando uma Katana e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`,
            (gen) => `usando uma Katana e ${gen.getWithArticle(gen.selectFrom('armas'))}`,
            (gen) => `usando uma Katana e uma Wakizashi`,
            (gen) => `usando uma Katana e um Arco Curto`
        ],

        'frade': [
            (gen) => `usando um Símbolo Sagrado e ${gen.getWithArticle(gen.selectFrom('magiaequip'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_leve'))}
            e ${gen.getWithArticle(gen.selectFrom('magiaequip'))}`,
            (gen) => `usando a arma favorita de seu Arconte e ${gen.getWithArticle(gen.selectFrom('magiaequip'))}`
        ],

        'arqueiro': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_distancia'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_long_range'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('bestas'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_distancia'))} 
            e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`
        ],

        'duelista': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))} em cada mão`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))}
            e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))} 
            e ${gen.getWithArticle(gen.selectFrom('escudos'))}`
        ],

        'lanceiro': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_haste'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_haste'))} 
            e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_haste'))} 
            e ${gen.getWithArticle(gen.selectFrom('escudos'))}`
        ],

        'assassino': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))} em cada mão`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))}
            e um ${gen.getRandomItem(['Kit de Disfarces', 'Kit de Ladrão', 'Kit de Venenos'])}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))} 
            e ${gen.getWithArticle(gen.selectFrom('armas_leve'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))} 
            e ${gen.getWithArticle(gen.selectFrom('armas_distancia'))}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_distancia'))} 
            e ${gen.getRandomItem(['Kit de Disfarces', 'Kit de Ladrão', 'Kit de Venenos'])}`
        ],

        'envenenador': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))} e Kit de Venenos`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))} 
            e um ${gen.getRandomItem(['Kit de Alquimia', 'Kit de Herbalismo', 'Kit de Venenos'])}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_distancia'))} e Kit de Venenos`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_distancia'))} 
            e um ${gen.getRandomItem(['Kit de Alquimia', 'Kit de Herbalismo', 'Kit de Venenos'])}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_leve'))} e Kit de Venenos`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_leve'))} 
            e um ${gen.getRandomItem(['Kit de Alquimia', 'Kit de Herbalismo', 'Kit de Venenos'])}`
        ],

        'espiao': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_leve'))} 
            e um ${gen.getRandomItem(['Kit de Disfarces', 'Kit de Ladrão'])}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_distancia'))} 
            e um ${gen.getRandomItem(['Kit de Disfarces', 'Kit de Ladrão'])}`,
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('laminas'))} 
            e um ${gen.getRandomItem(['Kit de Disfarces', 'Kit de Ladrão'])}`
        ],

        'monge': [
            (gen) => `usando ${gen.getWithArticle(gen.selectFrom('armas_monge'))}`,
            (gen) => `usando ${gen.selectUnique('armas_monge', 2).map(i => gen.getWithArticle(i)).join(' e ')}`,
            (gen) => `usando ${gen.getRandomItem(['Manoplas', 'Soqueiras', 'um Punho de Macaco', 'Tatuagens Místicas'])}`,
            (gen) => `usando armas improvisadas`,
            (gen) => `não usando nenhuma arma`
        ],

        'pugilista': [
            ...Array(4).fill((gen) => `usando ${gen.getRandomItem(['Manoplas', 'Soqueiras', 'Tatuagens Místicas'])}`),
            (gen) => `não usando nenhuma arma`
        ]
    }
};

// ================ GERADOR UNIFICADO ================
class UnifiedGenerator {
    constructor(data) {
        this.data = data;
        this.setupPatterns();
    }

    // Métodos auxiliares
    getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    selectFrom(category) {
        const items = this.data.weaponCategories[category];
        return this.getRandomItem(items);
    }

    selectUnique(category, count) {
        const items = this.data.weaponCategories[category];
        const selected = [];
        const available = [...items];

        while (selected.length < count && available.length > 0) {
            const index = Math.floor(Math.random() * available.length);
            selected.push(available[index]);
            available.splice(index, 1);
        }

        return selected;
    }

    getWithArticle(item) {
        if (!item) return '';

        const itemLower = item.toLowerCase();

        // Itens que já começam com artigo
        if (itemLower.startsWith('uma ') ||
            itemLower.startsWith('um ') ||
            itemLower.startsWith('o ') ||
            itemLower.startsWith('a ') ||
            itemLower.startsWith('componentes')) {
            return item;
        }

        let article = 'um';

        if (itemLower.endsWith('a') ||
            itemLower.endsWith('ã') ||
            itemLower.endsWith('ade') ||
            itemLower.endsWith('gem') ||
            itemLower.endsWith('ção') ||
            itemLower.endsWith('são') ||
            itemLower.includes('espada') ||
            itemLower.includes('lança') ||
            itemLower.includes('maça') ||
            itemLower.includes('foice') ||
            itemLower.includes('adaga') ||
            itemLower.includes('rapieira') ||
            itemLower.includes('varinha') ||
            itemLower.includes('besta')) {
            article = 'uma';
        }

        if (itemLower.endsWith('o') ||
            itemLower.endsWith('e') ||
            itemLower.endsWith('l') ||
            itemLower.endsWith('r') ||
            itemLower.includes('machado') ||
            itemLower.includes('martelo') ||
            itemLower.includes('arco') ||
            itemLower.includes('escudo') ||
            itemLower.includes('kit') ||
            itemLower.includes('amuleto') ||
            itemLower.includes('cajado') ||
            itemLower.includes('grimório')) {
            article = 'um';
        }

        return `${article} ${item}`;
    }

    // Substitui placeholders nos itens
    replacePlaceholders(item) {
        const replacements = {
            '\\[metal\\]': this.getRandomItem([
                'aço', 'adamante', 'bronze', 'cobre', 'estanho', 'ferro', 'latão', 'mithril',
                'oricalco', 'ouro', 'platina', 'prata'
            ]),
            '\\[elementos\\]': this.getRandomItem(['fogo', 'água', 'terra', 'ar', 'luz', 'trevas']),
            '\\[bebidas\\]': this.getRandomItem([
                'aguardente', 'cerveja', 'cerveja preta', 'conhaque', 'hidromel', 'licor de frutas',
                'rum', 'vinho'
            ]),
        };

        let newItem = item;
        for (const [key, value] of Object.entries(replacements)) {
            const regex = new RegExp(key, 'g');
            newItem = newItem.replace(regex, value);
        }
        return newItem;
    }

    // Obtém item aleatório com placeholders substituídos
    getRandomItemWithPlaceholders(array) {
        const item = this.getRandomItem(array);
        return this.replacePlaceholders(item);
    }

    setupPatterns() {
        this.patterns = {
            'arcanista': [
                ...Array(9).fill(() => `usando ${this.getWithArticle(this.selectFrom('magiaequip'))}`),
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`
            ],

            'artifice': [
                () => `usando um ${this.selectFrom('oficios')} e ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_leve'))} em cada mão`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_pesadas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_fogo'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_fogo'))} 
                e ${this.getWithArticle(this.selectFrom('armas'))}`
            ],

            'atirador': [
                () => `usando ${this.getWithArticle(this.selectFrom('pistolas'))} em cada mão`,
                () => `usando ${this.getWithArticle(this.selectFrom('pistolas'))} 
                e ${this.getWithArticle(this.selectFrom('laminas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_fogo'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_fogo'))} 
                e ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('bestas'))} 
                e ${this.getWithArticle(this.selectFrom('armas'))}`
            ],

            'barbaro': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas_leve'))} em cada mão`,
                () => `usando ${this.selectUnique('armas_leve', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_pesadas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_exoticas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_pesadas'))} 
                e ${this.getWithArticle(this.selectFrom('armas_leve'))}`
            ],

            'bardo': [
                () => `usando ${this.selectUnique('instrumentos', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('instrumentos'))} 
                e ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('instrumentos'))} e uma Espada Canora`,
                () => `usando ${this.getWithArticle(this.selectFrom('instrumentos'))} 
                e ${this.getWithArticle(this.selectFrom('magiaequip'))}`
            ],

            'cavaleiro': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas_melee'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_pesadas'))}`,
                () => `usando ${this.selectUnique('armas_melee', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_melee'))} 
                e ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_melee'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`
            ],

            'combat': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas_leve'))} em cada mão`,
                () => `usando ${this.selectUnique('armas_leve', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`
            ],

            'divino': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas_leve'))} em cada mão`,
                () => `usando ${this.selectUnique('armas_leve', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`,
                () => `usando um Símbolo Sagrado e ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando a arma favorita do seu Arconte`
            ],

            'druida': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas_leve'))} em cada mão`,
                () => `usando ${this.selectUnique('armas_leve', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('magiaequip'))}`,
                () => `não usando nenhuma arma`,
                () => `usando armas naturais`,
                () => `usando um ${this.getRandomItem(['Kit de Alquimia', 'Kit de Herbalismo', 'Kit Médico', 'Kit de Venenos'])} 
                e ${this.getWithArticle(this.selectFrom('magiaequip'))}`
            ],

            'ladino': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas_leve'))} em cada mão`,
                () => `usando ${this.selectUnique('armas_leve', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando uma Adaga e ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando uma Shuriken e ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando um Kit de Ladrão e ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando um Kit de Ladrão e ${this.getWithArticle(this.selectFrom('armas_leve'))}`
            ],

            'lutador': [
                () => `usando Manoplas`,
                () => `usando um Punho de Macaco`,
                () => `usando Soqueiras`,
                () => `usando Tatuagens Místicas`,
                () => `usando armas improvisadas`,
                () => `não usando nenhuma arma`
            ],

            'mistico': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas_leve'))} em cada mão`,
                () => `usando ${this.selectUnique('armas_leve', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('magiaequip'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`,
                () => `usando Manoplas`
            ],

            'patrulheiro': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas_leve'))} em cada mão`,
                () => `usando ${this.selectUnique('armas_leve', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_distancia'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_long_range'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas_exoticas'))}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`
            ],

            'generic': [
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))}`,
                () => `usando ${this.selectUnique('armas', 2).map(i => this.getWithArticle(i)).join(' e ')}`,
                () => `usando ${this.getWithArticle(this.selectFrom('armas'))} 
                e ${this.getWithArticle(this.selectFrom('escudos'))}`
            ]
        };

        this.archetypeExceptions = {
            'carrasco': 'divino',     // Carrasco usa padrão divino
            'paladino': 'divino',     // Paladino usa padrão divino
            'mestre_bebado': 'monge', // Mestre Bêbado usa padrão monge
            'guardiao': 'combat'      // Guardião usa padrão combat
        };

        for (const [archetype, patterns] of Object.entries(this.data.archetypePatterns)) {
            const boundPatterns = patterns.map(patternFn => {
                return () => patternFn(this);
            });

            this.patterns[archetype.toLowerCase()] = boundPatterns;
        }
    }

    getArchetypePattern(className, archetypeName) {
        if (!archetypeName || archetypeName === 'none') return null;

        // Normalizar a chave do arquétipo
        const archetypeKey = archetypeName.toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // Remover acentos
            .replace(/\s+/g, '_') // Substituir espaços por underline
            .replace(/[çc]/g, 'c'); // Normalizar ç/c

        // 1. Verifica se tem EXCEÇÃO no mapeamento
        if (this.archetypeExceptions[archetypeKey]) {
            const exceptionPattern = this.archetypeExceptions[archetypeKey];
            if (this.patterns[exceptionPattern]) {
                return {
                    patterns: this.patterns[exceptionPattern],
                    type: 'exception'
                };
            }
        }

        // 2. Se não tiver exceção, tenta padrão específico do arquétipo
        const originalArchetypeKeys = Object.keys(this.data.archetypePatterns);

        const matchingKeyRaw = originalArchetypeKeys.find(key => {
            const keyNorm = key.toLowerCase();
            return keyNorm === archetypeKey ||
                archetypeKey.includes(keyNorm) ||
                keyNorm.includes(archetypeKey);
        });

        if (matchingKeyRaw) {
            const compiledKey = matchingKeyRaw.toLowerCase();
            if (this.patterns[compiledKey]) {
                return {
                    patterns: this.patterns[compiledKey],
                    type: 'archetype'
                };
            }
        }

        // 3. Se não tiver padrão próprio, usa o padrão da classe
        const classInfo = this.data.classes[className];
        if (classInfo && this.patterns[classInfo.pattern]) {
            return {
                patterns: this.patterns[classInfo.pattern],
                type: 'class'
            };
        }

        return null;
    }

    // Gera equipamento para uma classe
    generateEquipment(className, archetypeName = null) {
        const classInfo = this.data.classes[className];
        if (!classInfo) return this.generateGenericEquipment();

        // VERIFICA se temos arquétipo com padrão próprio
        const archetypePattern = this.getArchetypePattern(className, archetypeName);

        let patterns, patternType, displayName;

        if (archetypePattern) {
            patterns = archetypePattern.patterns;
            patternType = archetypePattern.type;
            displayName = archetypeName ?
                `${classInfo.name} ${archetypeName}` :
                classInfo.name;
        } else {
            // Fallback para padrão normal da classe
            patternType = classInfo.pattern;
            patterns = this.patterns[patternType];
            displayName = classInfo.name;
        }

        if (!patterns || patterns.length === 0) return this.generateGenericEquipment();

        const pattern = this.getRandomItem(patterns);
        const description = pattern();

        return {
            className: displayName,
            description: description,
            type: patternType,
            archetype: archetypeName
        };
    }

    generateGenericEquipment() {
        return {
            className: 'Aventureiro',
            description: 'usando equipamento básico',
            type: 'generic'
        };
    }

    // Extrai itens do texto descritivo do equipamento
    extractEquipmentFromDescription(description) {
        if (!description) return [];

        // Remove "usando" ou "não usando" do início
        let cleanDesc = description.replace(/^(usando|não usando)\s+/, '').trim();

        // Casos especiais
        if (cleanDesc.includes('armas naturais') ||
            cleanDesc.includes('armas improvisadas') ||
            cleanDesc.includes('nenhuma arma') ||
            cleanDesc.includes('Manoplas') ||
            cleanDesc.includes('Soqueiras')) {
            return [cleanDesc];
        }

        const equipment = [];

        // Verificar se é "em cada mão"
        if (cleanDesc.includes(' em cada mão')) {
            const item = cleanDesc.replace(' em cada mão', '').trim();
            // Remover artigo se houver
            const cleanItem = item.replace(/^(um|uma)\s+/, '');
            // Capitalizar primeira letra
            const capitalizedItem = this.capitalizeFirstLetter(cleanItem);
            return [`${capitalizedItem} 2x`];
        }

        // Dividir por " e " para múltiplos itens
        const parts = cleanDesc.split(' e ');

        for (let part of parts) {
            // Remover artigos e espaços extras
            let item = part.replace(/^(um|uma)\s+/, '').trim();

            if (!item || item === '') continue;

            // Capitalizar a primeira letra
            item = this.capitalizeFirstLetter(item);

            // Remover parênteses de condição/material se estiverem no final
            if (item.includes(' (') && item.includes(')')) {
                const baseItem = item.split(' (')[0];
                const details = item.match(/\(([^)]+)\)/);
                if (details) {
                    // Se tiver detalhes, mantenha-os separados
                    item = `${baseItem} (${details[1]})`;
                } else {
                    item = baseItem;
                }
            }

            equipment.push(item);
        }

        return equipment;
    }

    // Método auxiliar para capitalizar strings
    capitalizeFirstLetter(string) {
        if (!string) return '';
        return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
    }

    // Gera inventário (4 itens + dinheiro)
    generateInventory(className = '') {
        const container = this.getRandomItem(this.data.containers);
        const items = this.generateFourItems();
        const money = this.generateMoney(className);

        const description = this.createPerchanceDescription(container, items, money);

        return {
            container,
            items,
            money,
            description
        };
    }

    generateFourItems() {
        const items = [];
        const usedItems = new Set();

        const weightedItems = [];

        this.data.inventoryItems.basicItems.forEach(item => {
            for (let i = 0; i < 4; i++) weightedItems.push(item);
        });

        this.data.inventoryItems.food.forEach(item => {
            for (let i = 0; i < 2; i++) weightedItems.push(item);
        });

        this.data.inventoryItems.games.forEach(item => {
            weightedItems.push(item);
        });

        this.data.inventoryItems.trickets.forEach(item => {
            weightedItems.push(item);
        });

        this.data.clothing.forEach(item => {
            weightedItems.push(item);
        });

        this.data.tools.forEach(item => {
            weightedItems.push(item);
        });

        while (items.length < 4 && weightedItems.length > 0) {
            const randomIndex = Math.floor(Math.random() * weightedItems.length);
            const selectedItem = weightedItems[randomIndex];

            if (!usedItems.has(selectedItem)) {
                const processedItem = this.replacePlaceholders(selectedItem);
                items.push(processedItem);
                usedItems.add(processedItem);

                const filteredItems = weightedItems.filter(item => item !== selectedItem);
                weightedItems.length = 0;
                weightedItems.push(...filteredItems);
            }
        }

        return items;
    }

    generateMoney(className = '') {
        // Se for nobre, gera Liras de Platina
        if (className.toLowerCase() === 'nobre') {
            const liras = Math.floor(Math.random() * 4) + 1; // 1-4 Liras
            return {
                type: 'liras',
                quantity: liras,
                totalFlorins: liras * 100, // 1 Lira = 100 Florins
                formatted: `${liras} ${liras === 1 ? 'Lira de Platina' : 'Liras de Platina'}`
            };
        }

        // Sistema normal para outras classes
        const random = Math.random() * 6; // 6 para manter as proporções (1+4+1)

        if (random < 1) {
            // 1/6 de chance: Pesos de Cobre
            const pesos = Math.floor(Math.random() * 121) + 60; // 60-180
            return {
                type: 'pesos',
                quantity: pesos,
                totalFlorins: pesos * 0.1, // 1 Peso = 0,1 Florim
                formatted: `${pesos} ${pesos === 1 ? 'Peso de Cobre' : 'Pesos de Cobre'}`
            };
        } else if (random < 5) {
            // 4/6 de chance: Florins de Prata (peso 4)
            const florins = Math.floor(Math.random() * 13) + 12; // 12-24
            return {
                type: 'florins',
                quantity: florins,
                totalFlorins: florins, // 1 Florim = 1 Florim
                formatted: `${florins} ${florins === 1 ? 'Florim de Prata' : 'Florins de Prata'}`
            };
        } else {
            // 1/6 de chance: Dobrões de Ouro
            const dobroes = Math.floor(Math.random() * 3) + 2; // 2-4
            return {
                type: 'dobroes',
                quantity: dobroes,
                totalFlorins: dobroes * 10, // 1 Dobrão = 10 Florins
                formatted: `${dobroes} ${dobroes === 1 ? 'Dobrão de Ouro' : 'Dobrões de Ouro'}`
            };
        }
    }

    createPerchanceDescription(container, items, money) {
        let containerArticle = 'uma';
        const containerLower = container.toLowerCase();

        if (containerLower.startsWith('odre') ||
            containerLower.startsWith('baú') ||
            containerLower.startsWith('alforje') ||
            containerLower.startsWith('cartucheira')) {
            containerArticle = 'um';
        }

        const formattedItems = items.map((item, index) =>
            this.formatInventoryItem(item, index)
        );

        let itemsText = '';
        if (formattedItems.length === 1) {
            itemsText = formattedItems[0];
        } else if (formattedItems.length === 2) {
            itemsText = `${formattedItems[0]} e ${formattedItems[1]}`;
        } else {
            const lastItem = formattedItems.pop();
            itemsText = `${formattedItems.join(', ')} e ${lastItem}`;
        }

        return `Carrega ${containerArticle} ${container.toLowerCase()} com ${itemsText} e ${money.formatted}`;
    }

    formatInventoryItem(item, index) {
        const itemLower = item.toLowerCase();

        if (index === 0) {
            if (itemLower.startsWith('kit de') ||
                itemLower.startsWith('equipamento de') ||
                itemLower.startsWith('ferramentas de') ||
                itemLower.startsWith('caixa de')) {
                return item;
            }

            if (itemLower.startsWith('a') || itemLower.startsWith('e') ||
                itemLower.startsWith('i') || itemLower.startsWith('o') ||
                itemLower.startsWith('u') || itemLower.startsWith('há')) {
                return item;
            }

            const needsArticle = !itemLower.includes('s ') &&
                !itemLower.endsWith('s') &&
                !itemLower.includes('(15m)') &&
                !itemLower.includes(')');

            if (needsArticle) {
                const article = itemLower.startsWith('a') ? 'uma' : 'um';
                return `${article} ${item}`;
            }
        }

        return item;
    }

    // Gera tudo combinado
    generateComplete(className, options = {}, archetype = null) {
        const { includeEquipment = true } = options;

        let equipment = null;
        let classNameDisplay = 'Aventureiro';

        if (includeEquipment && className !== 'inventory-only') {
            equipment = this.generateEquipment(className, archetype);
            classNameDisplay = classNameDisplay = equipment.className;
        }

        const inventory = this.generateInventory(classNameDisplay);

        // Criar descrição combinada
        let combinedDescription = '';
        if (equipment) {
            combinedDescription = `Um ${classNameDisplay} ${equipment.description.toLowerCase()}. ${inventory.description}`;
        } else {
            combinedDescription = `Um aventureiro que ${inventory.description.toLowerCase()}`;
        }

        return {
            className: classNameDisplay,
            equipment: equipment,
            inventory: inventory,
            description: combinedDescription,
            type: includeEquipment ? 'complete' : 'inventory-only',
            archetype: archetype  // ← Inclui o arquétipo no resultado
        };
    }
}

// ================ INTERFACE DO USUÁRIO UNIFICADA ================
class UnifiedEquipmentUI {
    constructor(generator, containerId) {
        this.generator = generator;
        this.containerId = containerId;
        this.currentResult = null;
        this.storageKey = 'myraUnifiedEquipmentHistory';
    }

    render() {
        const container = document.getElementById(this.containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="generator-header">
                <h2>🎒⚔️ Equipamento & Inventário</h2>
                <button class="toggle-controls-btn">
                    <span class="icon">▼</span>
                    <span class="text">Mostrar Controles</span>
                </button>
            </div>
            
            <div class="generator-controls">
                <div class="controls-grid equipment-controls">
                    <div class="control-group side-by-side">
                        <div class="side-by-side-container">
                            <!-- CLASSE -->
                            <div class="side-by-side-item">
                                <div id="class-container" class="archetype-container class-container" style="display: block;">
                                    <label for="class-select" class="select-label">
                                        Classe:
                                    </label>
                                    <div class="control-row">
                                        <select id="class-select" class="form-select">
                                            <option value="random">🎲 Classe Aleatória</option>
                                            <option value="inventory-only">🎒 Apenas Inventário</option>
                                            ${Object.entries(this.generator.data.classes)
                .filter(([id]) => id !== 'aventureiro')
                .map(([id, data]) =>
                    `<option value="${id}">${data.name}</option>`
                ).join('')}
                                        </select>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- ARQUÉTIPO -->
                            <div class="side-by-side-item">
                                <div id="archetype-container" class="archetype-container" style="display: block;">
                                    <label for="archetype-select" class="select-label">
                                        Arquétipo:
                                    </label>
                                    <div class="control-row">
                                        <select id="archetype-select" class="form-select">
                                            <option value="random">🎲 Aleatório</option>
                                            <option value="none">Sem arquétipo específico</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="control-group">
                        <h3>⚙️ Opções</h3>
                        <div class="control-row">
                            <label class="checkbox-label">
                                <input type="checkbox" id="include-equipment" checked>
                                Incluir equipamento de classe
                            </label>
                        </div>
                        <div class="control-row">
                            <label class="checkbox-label">
                                <input type="checkbox" id="show-details" checked>
                                Mostrar detalhes completos
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="action-buttons">
                <button id="generate-btn" class="btn btn-primary">
                    🎲 Gerar
                </button>
                <button id="save-btn" class="btn btn-secondary">
                    💾 Salvar
                </button>
            </div>
            
            <div class="output-content" id="output-content">
                <p class="placeholder">Clique em "Gerar Tudo" para começar!</p>
            </div>
            
            <div class="generator-history">
                <div class="history-header">
                    <h3>📜 Histórico</h3>
                    <button id="clear-history-btn" class="btn btn-danger equip-clear-btn">🗑️ Limpar</button>
                </div>
                <div id="equipment-history-list" class="history-list">
                    <p class="empty-history">Nenhum resultado salvo ainda.</p>
                </div>
            </div>
            
            <div class="generator-info">
                <h4>📝 Sobre este Gerador</h4>
                <p>Este gerador cria descrições completas no formato:</p>
                <ul>
                    <li><strong>Com classe:</strong> "Um [Classe] usando [equipamento]. Carrega [container] com [4 itens] e [X] Florins de Prata."</li>
                    <li><strong>Apenas inventário:</strong> "Um aventureiro que carrega [container] com [4 itens] e [X] Florins de Prata."</li>
                </ul>
                <p>Exemplo: <em>"Um Ladino usando uma Adaga e uma Espada Curta. Carrega uma mochila com um conjunto de dados, kit de fantasias, uma pá, um frasco de água benta e 12 Florins de Prata."</em></p>
            </div>
        `;

        this.setupEventListeners();
        this.updateHistoryDisplay();
        this.toggleControls();
        this.toggleClassSelect();

        const initialClass = document.getElementById('class-select')?.value;
        if (initialClass) {
            this.updateArchetypeList(initialClass);
        }
    }

    setupEventListeners() {
        document.getElementById('generate-btn')?.addEventListener('click', () => this.generate());
        document.getElementById('copy-output-btn')?.addEventListener('click', () => this.copyOutput());
        document.getElementById('save-btn')?.addEventListener('click', () => this.saveCurrent());
        document.getElementById('clear-history-btn')?.addEventListener('click', () => this.clearHistory());

        document.getElementById('include-equipment')?.addEventListener('change', () => this.toggleClassSelect());

        document.querySelector('.toggle-controls-btn')?.addEventListener('click', () =>
            this.toggleControls());

        // Atualiza arquétipos quando a classe muda
        document.getElementById('class-select')?.addEventListener('change', (e) => {
            this.updateArchetypeList(e.target.value);
        });

        // Atalhos de teclado (mantidos)
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'g') {
                e.preventDefault();
                this.generate();
            }
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                this.saveCurrent();
            }
        });
    }

    updateArchetypeList(className) {
        const container = document.getElementById('archetype-container');
        const select = document.getElementById('archetype-select');

        if (!container || !select) return;

        // Limpa opções antigas (mantém apenas "Sem arquétipo específico" e "Aleatório")
        while (select.options.length > 2) {
            select.remove(2);
        }

        // Se não for uma classe válida, desabilita e reseta
        if (className === 'random' || className === 'inventory-only' || !className) {
            select.disabled = true;
            select.value = 'none';
            return;
        }

        // Habilita o select
        select.disabled = false;

        // Adiciona arquétipos disponíveis para esta classe
        const archetypes = this.generator.data.classArchetypes[className];
        if (archetypes && archetypes.length > 0) {
            archetypes.forEach(arch => {
                const option = document.createElement('option');
                option.value = arch;
                option.textContent = arch;
                select.appendChild(option);
            });
        } else {
            // Se não tem arquétipos, desabilita e mantém "none"
            select.disabled = true;
            select.value = 'none';
        }
    }

    toggleControls() {
        const controls = document.querySelector('.generator-controls');
        const toggleBtn = document.querySelector('.toggle-controls-btn');
        if (controls && toggleBtn) {
            controls.classList.toggle('show');
            const icon = toggleBtn.querySelector('.icon');
            const text = toggleBtn.querySelector('.text');
            if (controls.classList.contains('show')) {
                icon.textContent = '▲';
                text.textContent = 'Ocultar Controles';
            } else {
                icon.textContent = '▼';
                text.textContent = 'Mostrar Controles';
            }
        }
    }

    toggleClassSelect() {
        const includeEquipment = document.getElementById('include-equipment')?.checked ?? true;
        const classSelect = document.getElementById('class-select');

        if (classSelect) {
            classSelect.disabled = !includeEquipment;

            if (!includeEquipment) {
                // Se não incluir equipamento, forçar "Apenas Inventário"
                classSelect.value = 'inventory-only';
                // Atualiza arquétipos para desabilitar
                this.updateArchetypeList('inventory-only');
            } else if (classSelect.value !== 'inventory-only') {
                // Atualiza arquétipos para a classe selecionada
                this.updateArchetypeList(classSelect.value);
            }
        }
    }

    generate() {
        const includeEquipment = document.getElementById('include-equipment')?.checked ?? true;
        const classSelect = document.getElementById('class-select');
        const className = classSelect?.value || 'random';
        const archetypeSelect = document.getElementById('archetype-select');

        let actualClass = 'inventory-only';
        let archetype = null;

        if (includeEquipment && className !== 'inventory-only') {
            if (className === 'random') {
                // 1. Seleciona uma classe aleatória
                actualClass = this.getRandomClass();

                // 2. SEMPRE tenta selecionar um arquétipo para a classe aleatória
                const archetypes = this.generator.data.classArchetypes[actualClass];
                if (archetypes && archetypes.length > 0) {
                    archetype = this.generator.getRandomItem(archetypes);
                }
                // Se não houver arquétipos definidos, archetype permanece null
            } else {
                actualClass = className;

                // Para classes específicas, mantém a lógica original
                if (archetypeSelect && !archetypeSelect.disabled) {
                    const archetypeValue = archetypeSelect.value;

                    if (archetypeValue === 'random') {
                        const archetypes = this.generator.data.classArchetypes[actualClass];
                        if (archetypes && archetypes.length > 0) {
                            archetype = this.generator.getRandomItem(archetypes);
                        }
                    } else if (archetypeValue !== 'none') {
                        archetype = archetypeValue;
                    }
                }
            }
        }

        const result = this.generator.generateComplete(actualClass, {
            includeEquipment: includeEquipment
        }, archetype);

        this.currentResult = result;
        this.displayResult(result, true);
    }

    getRandomClass() {
        const classes = Object.keys(this.generator.data.classes).filter(id => id !== 'aventureiro');
        return classes[Math.floor(Math.random() * classes.length)];
    }

    displayResult(result, showDetails = true) {
        const output = document.getElementById('output-content');
        if (!output) return;

        const money = result.inventory.money;

        // Extrair itens de equipamento se houver
        let equipmentItems = [];
        if (result.equipment && result.equipment.description) {
            equipmentItems = this.generator.extractEquipmentFromDescription(result.equipment.description);
        }

        output.innerHTML = `
            <div class="character-card">
                <div class="character-card-header">
                    <h3>${result.className}</h3>
                    <span class="character-class">${result.type === 'complete' ? 'Equipamento + Inventário' : 'Apenas Inventário'}</span>
                </div>
                
                <div class="character-card-body">
                    <div class="character-field">
                        <span class="field-label">📝 Descrição Completa</span>
                        <div class="field-value unified-description">
                            ${result.description}
                        </div>
                    </div>
                    
                    ${showDetails ? `
                        <div class="two-column-layout">
                            ${equipmentItems.length > 0 ? `
                                <div class="column">
                                    <div class="column-content">
                                        <span class="field-label">⚔️ Equipamento</span>
                                        <div class="field-value">
                                            <ul class="equipment-item">
                                                ${equipmentItems.map(item => `
                                                    <li>${item}</li>
                                                `).join('')}
                                            </ul>
                                            <div class="type-tag">Tipo: ${result.equipment?.type || 'generic'}</div>
                                        </div>
                                    </div>
                                </div>
                            ` : ''}
                            
                            <div class="column ${equipmentItems.length > 0 ? '' : 'full-width'}">
                                <div class="column-content">
                                    <span class="field-label">🎒 Inventário</span>
                                    <div class="field-value">
                                        <div><strong>Container:</strong> ${result.inventory.container}</div>
                                        <div><strong>Itens (4):</strong></div>
                                        <ul class="unified-items-list">
                                            ${result.inventory.items.map(item => `
                                                <li>${item}</li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="character-field money-section equip-money">
                            <span class="field-label">💰 Dinheiro</span>
                            <div class="field-value money-breakdown">
                                <div><strong>${result.inventory.money.formatted}</strong></div>
                                <div>Total em prata: ${money.totalFlorins.toFixed(1)} Florins</div>
                            </div>
                        </div>
                    ` : ''}
                </div>
                
                <div class="character-card-footer">
                    <div class="character-actions">
                        <small>Gerado em ${new Date().toLocaleTimeString()}</small>
                        <div>
                            <button class="btn btn-small" onclick="unifiedEquipmentUI.copyDescription()">📋 Copiar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    copyDescription() {
        if (!this.currentResult) {
            this.showMessage('Nenhum resultado para copiar!', 'warning');
            return;
        }

        const text = this.currentResult.description;
        navigator.clipboard.writeText(text)
            .then(() => this.showMessage('Descrição copiada!', 'success'))
            .catch(() => {
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                this.showMessage('Descrição copiada!', 'success');
            });
    }

    copyOutput() {
        const output = document.getElementById('output-content');
        if (!output) return;

        const text = output.innerText;
        navigator.clipboard.writeText(text)
            .then(() => this.showMessage('Conteúdo copiado!', 'success'))
            .catch(() => this.showMessage('Erro ao copiar!', 'error'));
    }

    saveCurrent() {
        if (!this.currentResult) {
            this.showMessage('Nenhum resultado para salvar!', 'warning');
            return;
        }

        const history = this.loadHistory();
        const entry = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            result: this.currentResult,
            title: `${this.currentResult.className} - ${this.currentResult.type === 'complete' ? 'Equipamento + Inventário' : 'Inventário'}`,
            type: 'unified'
        };

        history.unshift(entry);
        if (history.length > 20) history.pop();

        localStorage.setItem(this.storageKey, JSON.stringify(history));
        this.updateHistoryDisplay();
        this.showMessage('Salvo no histórico!', 'success');
    }

    loadHistory() {
        try {
            return JSON.parse(localStorage.getItem(this.storageKey)) || [];
        } catch {
            return [];
        }
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('equipment-history-list');
        if (!historyList) return;

        const history = this.loadHistory();

        if (history.length === 0) {
            historyList.innerHTML = '<p class="empty-history">Nenhum resultado salvo ainda.</p>';
            return;
        }

        historyList.innerHTML = history.slice(0, 10).map(entry => `
            <div class="history-item" data-id="${entry.id}">
                <div class="history-item-header">
                    <strong>${entry.title}</strong>
                    <small>${new Date(entry.timestamp).toLocaleDateString()}</small>
                </div>
                <div class="history-item-body">
                    <p>${entry.result.description.substring(0, 70)}...</p>
                </div>
                <div class="history-item-actions">
                    <button class="btn-history-load" title="Carregar">↻</button>
                    <button class="btn-history-delete" title="Remover">×</button>
                </div>
            </div>
        `).join('');

        historyList.querySelectorAll('.btn-history-load').forEach((btn, index) => {
            btn.addEventListener('click', () => this.loadFromHistory(index));
        });

        historyList.querySelectorAll('.btn-history-delete').forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteFromHistory(index);
            });
        });
    }

    loadFromHistory(index) {
        const history = this.loadHistory();
        if (index >= 0 && index < history.length) {
            const entry = history[index];
            this.currentResult = entry.result;
            this.displayResult(entry.result, true);
            this.showMessage('Carregado do histórico!', 'success');
        }
    }

    deleteFromHistory(index) {
        const history = this.loadHistory();
        if (index >= 0 && index < history.length) {
            history.splice(index, 1);
            localStorage.setItem(this.storageKey, JSON.stringify(history));
            this.updateHistoryDisplay();
            this.showMessage('Removido do histórico!', 'info');
        }
    }

    clearHistory() {
        if (confirm('Limpar todo o histórico?')) {
            localStorage.removeItem(this.storageKey);
            this.updateHistoryDisplay();
            this.showMessage('Histórico limpo!', 'success');
        }
    }

    showMessage(text, type = 'info') {
        const message = document.createElement('div');
        message.className = `flash-message ${type}`;
        message.textContent = text;
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 10px 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'warning' ? '#FF9800' : '#2196F3'};
            color: white;
            border-radius: 4px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            font-family: inherit;
            font-size: 0.75rem;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;

        document.body.appendChild(message);

        setTimeout(() => {
            message.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => document.body.removeChild(message), 300);
        }, 2000);
    }
}

// ================ ESTILOS CSS ADICIONAIS ================
const addUpdatedUnifiedStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        /* Myra T20 Unified Equipment Generator - Estilo Harmonizado */
        .myra-generator {
            --mg-primary: var(--md-primary-fg-color, #4051b5);
            --mg-primary-dark: var(--md-primary-fg-color--dark, #303f9f);
            --mg-accent: var(--md-accent-fg-color, #f50057);
            --mg-bg: var(--md-default-bg-color, #ffffff);
            --mg-bg-alt: var(--md-default-fg-color--lightest, #f5f5f5);
            --mg-text: var(--md-default-fg-color, #333333);
            --mg-text-light: var(--md-default-fg-color--light, #666666);
            --mg-border: var(--md-default-fg-color--lightest, #e0e0e0);
            --mg-shadow: 0 1px 3px rgba(0,0,0,0.1);
            --mg-radius: 6px;
            
            font-family: inherit !important;
            font-size: 0.75rem !important;
            line-height: 1.4 !important;
            color: var(--mg-text);
            background: var(--mg-bg);
            border-radius: var(--mg-radius);
            box-shadow: var(--mg-shadow);
            border: 1px solid var(--mg-border);
            padding: 0.75rem;
            margin: 1rem 0;
            width: 100%;
            box-sizing: border-box;
            max-width: 100%;
            overflow: hidden;
        }

        /* Header com toggle button - idêntico ao character generator */
        .myra-generator .generator-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.75rem;
            padding-bottom: 0.5rem;
            border-bottom: 1px solid var(--mg-border);
        }

        .myra-generator .generator-header h2 {
            margin: 0;
            font-size: 0.9rem;
            font-weight: 600;
            color: var(--mg-primary);
            font-family: inherit;
        }

        /* Toggle button idêntico */
        .myra-generator .toggle-controls-btn {
            padding: 0.25rem 0.5rem;
            background: var(--mg-primary);
            color: white;
            border: none;
            border-radius: 4px;
            font-size: 0.7rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.25rem;
            height: 1.75rem;
        }

        .myra-generator .toggle-controls-btn:hover {
            background: var(--mg-primary-dark);
        }

        /* Controls section - idêntico */
        .myra-generator .generator-controls {
            background: var(--mg-bg-alt);
            border-radius: var(--mg-radius);
            padding: 0;
            border: 1px solid var(--mg-border);
            overflow: hidden;
            max-height: 0;
            opacity: 0;
            transition: max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease;
        }

        .myra-generator .generator-controls.show {
            padding: 0.75rem;
            max-height: 1000px;
            opacity: 1;
            margin-bottom: 0.75rem;
        }

        /* Controls grid - idêntico */
        .myra-generator .controls-grid {
            flex-direction: column;
            gap: 0.75rem;
        }

        .myra-generator .equipment-controls {
            display: flex;
        }

        .myra-generator .control-group {
            border-bottom: 1px solid var(--mg-border);
            break-inside: avoid;
        }

        .myra-generator .control-group:last-of-type {
            margin-bottom: 0;
            padding-bottom: 0;
            border-bottom: none;
        }

        .myra-generator .control-group h3 {
            margin: 0 0 0.35rem 0;
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--mg-primary);
            font-family: inherit;
        }

        /* Layout lado a lado para Classe e Arquétipo - adaptado */
        .myra-generator .side-by-side {
            border-right: none;
        }

        .myra-generator .side-by-side-container {
            display: grid;
            grid-template-columns: 1fr;
            gap: 0.75rem;
            margin-top: 0.5rem;
        }

        @media screen and (min-width: 600px) {
            .myra-generator .side-by-side-container {
                grid-template-columns: 1fr 1fr;
                align-items: center;
            }
        }

        .myra-generator .side-by-side-item {
            display: flex;
            flex-direction: column;
            width: 100%;
        }

        .myra-generator .select-label {
            display: block;
            margin-bottom: 0.25rem;
            font-size: 0.75rem;
            color: var(--mg-text-light);
        }

        .myra-generator .class-container {
            border: none;
            background: none;
        }

        .myra-generator .archetype-container {
            display: block !important;
            width: 100%;
        }

        .myra-generator .archetype-container label {
            display: block;
            margin-bottom: 0.25rem;
            font-size: 0.75rem;
            color: var(--mg-text-light);
        }

        .myra-generator .form-select:disabled {
            background-color: var(--mg-bg-alt);
            opacity: 0.7;
            cursor: not-allowed;
        }

        /* Control rows - idêntico */
        .myra-generator .control-row {
            display: flex;
            gap: 0.5rem;
            align-items: center;
            margin-bottom: 0.35rem;
            width: 100%;
        }

        .myra-generator .control-row:last-child {
            margin-bottom: 0;
        }

        /* Form elements - idênticos */
        .myra-generator .form-select {
            flex: 1;
            padding: 0.3rem 0.4rem;
            border: 1px solid var(--mg-border);
            border-radius: 4px;
            background: var(--mg-bg);
            color: var(--mg-text);
            font-family: inherit;
            font-size: 0.75rem !important;
            height: 1.75rem;
            min-height: 1.75rem;
            line-height: 1.2;
        }

        .myra-generator .form-select:disabled {
            background-color: var(--mg-bg-alt);
            opacity: 0.7;
            cursor: not-allowed;
        }

        /* Checkbox labels - idênticos */
        .myra-generator .checkbox-label {
            display: flex;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.75rem;
            color: var(--mg-text);
            cursor: pointer;
        }

        .myra-generator .checkbox-label input[type="checkbox"] {
            margin: 0;
            width: 0.9rem;
            height: 0.9rem;
            cursor: pointer;
        }

        /* Action buttons - idênticos */
        .myra-generator .action-buttons {
            display: flex;
            gap: 0.5rem;
            margin: 0.75rem 0;
            flex-wrap: wrap;
            width: 100%;
        }

        .myra-generator .btn {
            padding: 0.3rem 0.5rem;
            border: none;
            border-radius: 4px;
            font-family: inherit;
            font-size: 0.75rem !important;
            cursor: pointer;
            font-weight: 500;
            height: 1.75rem;
            display: flex;
            align-items: center;
            justify-content: center;
            flex: 1;
            min-width: 100px;
        }

        @media screen and (min-width: 600px) {
            .myra-generator .btn {
                min-width: 120px;
            }
        }

        .myra-generator .btn-primary {
            background: var(--mg-primary);
            color: white;
        }

        .myra-generator .btn-secondary {
            background: var(--mg-accent);
            color: white;
        }

        .myra-generator .btn-danger {
            background: #dc3545;
            color: white;
        }

        .myra-generator .btn-small {
            padding: 0.2rem 0.4rem;
            font-size: 0.65rem !important;
            height: auto;
            min-width: auto;
            flex: none;
        }

        /* Output section - estilização harmonizada */
        .myra-generator .generator-output {
            background: var(--mg-bg);
            border: 1px solid var(--mg-border);
            border-radius: var(--mg-radius);
            padding: 0.75rem;
            margin-top: 0.5rem;
        }

        .myra-generator .output-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.6rem;
            padding-bottom: 0.4rem;
            border-bottom: 1px solid var(--mg-border);
        }

        .myra-generator .output-header h2 {
            margin: 0;
            font-size: 0.9rem;
            font-weight: 600;
            color: var(--mg-primary);
            font-family: inherit;
        }

        /* Character card - estilo harmonizado */
        .myra-generator .character-card {
            background: var(--mg-bg-alt);
            border-radius: 4px;
            border: 1px solid var(--mg-border);
            font-size: 0.75rem;
        }

        .myra-generator .character-card-header {
            background: var(--mg-primary);
            color: white;
            padding: 0.4rem 0.6rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .myra-generator .character-card-header h3 {
            margin: 0;
            font-size: 0.85rem;
            font-weight: 600;
            font-family: inherit;
        }

        .myra-generator .character-class {
            background: white;
            color: var(--mg-primary);
            padding: 0.15rem 0.35rem;
            border-radius: 3px;
            font-size: 0.65rem;
            font-weight: bold;
        }

        .myra-generator .character-card-body {
            padding: 0.6rem;
        }

        .myra-generator .character-field {
            margin-bottom: 0.35rem;
            padding-bottom: 0.35rem;
            border-bottom: 1px solid var(--mg-border);
            font-size: 0.75rem;
        }

        .myra-generator .character-field:last-child {
            margin-bottom: 0;
            padding-bottom: 0;
            border-bottom: none;
        }

        .myra-generator .field-label {
            display: block;
            font-weight: 600;
            color: var(--mg-primary);
            font-size: 0.7rem;
            margin-bottom: 0.15rem;
        }

        .myra-generator .field-value {
            color: var(--mg-text);
            font-size: 0.75rem;
        }

        /* Two column layout para equipamento e inventário */
        .myra-generator .two-column-layout {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            margin: 0.5rem 0;
        }

        @media screen and (min-width: 600px) {
            .myra-generator .two-column-layout {
                flex-direction: row;
                gap: 1rem;
            }
        }

        .myra-generator .column {
            flex: 1;
            min-width: 0; /* Permite que as colunas encolham */
        }

        .myra-generator .column.full-width {
            flex: 1 1 100%;
        }

        .myra-generator .column-content {
            background: rgba(0,0,0,0.02);
            border: 1px solid var(--mg-border);
            border-radius: 4px;
            padding: 0.6rem;
            height: 100%;
            display: flex;
            flex-direction: column;
        }

        /* Listas de itens - estilo harmonizado */
        .myra-generator .equipment-item,
        .myra-generator .unified-items-list {
            list-style: none;
            border-left: none;
            padding: 0;
            margin: 0;
            flex: 1;
        }

        .myra-generator .equipment-item li,
        .myra-generator .unified-items-list li {
            padding: 0.3rem 0;
            border-bottom: 1px dashed var(--mg-border);
            display: flex;
            align-items: center;
            font-size: 0.75rem;
            padding-left: 1.5rem;
            line-height: 1.3;
        }

        .myra-generator .equipment-item li:last-child,
        .myra-generator .unified-items-list li:last-child {
            border-bottom: none;
        }

        .myra-generator .equipment-item li:before {
            content: "🗡️";
            margin-left: -1.5rem;
            margin-right: 0.5rem;
            font-size: 0.8em;
            flex-shrink: 0;
        }

        .myra-generator .unified-items-list li:before {
            content: "📦";
            margin-left: -1.5rem;
            margin-right: 0.5rem;
            font-size: 0.8em;
            flex-shrink: 0;
        }

        /* Descrição unificada */
        .myra-generator .unified-description {
            font-style: italic;
            color: var(--mg-text);
            padding: 0.5rem;
            background: rgba(0,0,0,0.03);
            border-radius: 4px;
            border-left: 3px solid var(--mg-primary);
            margin: 0.4rem 0;
            font-size: 0.8rem;
            line-height: 1.4;
        }

        /* Seção de dinheiro */
        .myra-generator .money-section .equip-money {
            margin-top: 0.5rem;
            padding-top: 0.5rem;
            border-top: 1px solid var(--mg-border);
        }

        .myra-generator .money-breakdown {
            font-size: 0.75rem;
            color: var(--mg-text-light);
        }

        .myra-generator .money-breakdown div {
            margin: 0.1rem 0;
        }

        /* Type tag */
        .myra-generator .type-tag {
            display: inline-block;
            background: var(--mg-primary);
            color: white;
            padding: 0.15rem 0.4rem;
            border-radius: 3px;
            font-size: 0.65rem;
            margin-top: 0.5rem;
            align-self: flex-start;
        }

        /* History section - estilo harmonizado */
        .myra-generator .generator-history {
            margin-top: 0.75rem;
            padding: 0.6rem;
            background: var(--mg-bg-alt);
            border-radius: var(--mg-radius);
            border: 1px solid var(--mg-border);
        }

        .myra-generator .history-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
            padding-bottom: 0.4rem;
            border-bottom: 1px solid var(--mg-border);
        }

        .myra-generator .history-header h3 {
            margin: 0;
            font-size: 0.85rem;
            font-weight: 600;
            color: var(--mg-primary);
            font-family: inherit;
        }

        .myra-generator .history-list {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .myra-generator .history-item {
            background: var(--mg-bg);
            border: 1px solid var(--mg-border);
            border-radius: 4px;
            padding: 0.5rem;
            font-size: 0.75rem;
        }

        .myra-generator .history-item-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 0.25rem;
        }

        .myra-generator .history-item-header strong {
            font-size: 0.75rem;
            color: var(--mg-text);
        }

        .myra-generator .history-item-header small {
            font-size: 0.65rem;
            color: var(--mg-text-light);
        }

        .myra-generator .history-item-body p {
            margin: 0;
            font-size: 0.7rem;
            color: var(--mg-text-light);
            line-height: 1.3;
        }

        .myra-generator .history-item-actions {
            display: flex;
            gap: 0.25rem;
            margin-top: 0.25rem;
            justify-content: flex-end;
        }

        .myra-generator .btn-history-load,
        .myra-generator .btn-history-delete {
            padding: 0.15rem 0.3rem;
            border: 1px solid var(--mg-border);
            background: white;
            border-radius: 3px;
            font-size: 0.7rem;
            cursor: pointer;
            line-height: 1;
        }

        .myra-generator .btn-history-load:hover {
            background: var(--mg-primary);
            color: white;
            border-color: var(--mg-primary);
        }

        .myra-generator .btn-history-delete:hover {
            background: #dc3545;
            color: white;
            border-color: #dc3545;
        }

        /* Informação do gerador */
        .myra-generator .generator-info {
            margin-top: 0.75rem;
            padding: 0.6rem;
            background: rgba(0,0,0,0.02);
            border-radius: 4px;
            border: 1px solid var(--mg-border);
            font-size: 0.75rem;
        }

        .myra-generator .generator-info h4 {
            margin: 0 0 0.35rem 0;
            font-size: 0.8rem;
            color: var(--mg-primary);
            font-weight: 600;
            font-family: inherit;
        }

        .myra-generator .generator-info p {
            margin: 0.25rem 0;
            color: var(--mg-text);
            font-size: 0.7rem;
            line-height: 1.3;
        }

        .myra-generator .generator-info ul {
            padding-left: 1rem;
            margin: 0.35rem 0;
        }

        .myra-generator .generator-info li {
            margin-bottom: 0.15rem;
            color: var(--mg-text-light);
            font-size: 0.7rem;
        }

        .myra-generator .generator-info strong {
            color: var(--mg-text);
        }

        .myra-generator .generator-info em {
            font-style: italic;
            color: var(--mg-text);
            display: block;
            margin-top: 0.25rem;
            padding: 0.35rem;
            background: rgba(0,0,0,0.03);
            border-radius: 3px;
            font-size: 0.7rem;
        }

        /* Ajustes específicos para o botão Limpar */
        .myra-generator .equip-clear-btn {
            width: 100px !important;
            min-width: 100px;
            flex: none !important;
            margin-left: auto;
        }

        @media screen and (min-width: 600px) {
            .myra-generator .equip-clear-btn {
                min-width: 120px;
            }
        }

        /* Flash messages */
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }

        /* Estilos responsivos adicionais */
        @media screen and (max-width: 599px) {
            .myra-generator .action-buttons {
                flex-direction: column;
            }
            
            .myra-generator .btn {
                width: 100%;
            }
            
            .myra-generator .clear-btn {
                margin-left: 0;
            }
            
            .myra-generator .two-column-layout {
                flex-direction: column;
            }
        }

        /* Fix para Material theme */
        .md-typeset .myra-generator h1,
        .md-typeset .myra-generator h2,
        .md-typeset .myra-generator h3,
        .md-typeset .myra-generator h4 {
            color: inherit !important;
            font-family: inherit !important;
            font-weight: 600 !important;
            letter-spacing: normal !important;
        }

        .md-typeset .myra-generator * {
            box-sizing: border-box;
        }

        .myra-generator * {
            max-width: 100%;
        }
    `;
    document.head.appendChild(style);
};

// ================ EXPORTAÇÃO GLOBAL ================
window.UnifiedEquipmentGenerator = UnifiedGenerator;
window.UnifiedEquipmentData = UnifiedEquipmentData;
window.UnifiedEquipmentUI = UnifiedEquipmentUI;

console.log('✅ Unified Equipment Generator ready for integration');

// ================ INICIALIZAÇÃO ATUALIZADA ================
document.addEventListener('DOMContentLoaded', function () {
    console.log('📄 DOM ready, initializing Updated Unified Equipment & Inventory Generator...');

    // Adicionar estilos específicos
    addUpdatedUnifiedStyles();

    const container = document.getElementById('equipment-generator');
    if (container) {
        try {
            const generator = new UnifiedGenerator(UnifiedEquipmentData);
            const ui = new UnifiedEquipmentUI(generator, 'equipment-generator');
            ui.render();

            window.unifiedGenerator = generator;
            window.unifiedEquipmentUI = ui;

            console.log('🎉 Updated Unified Equipment & Inventory Generator ready!');
        } catch (error) {
            console.error('❌ Error initializing unified generator:', error);
            container.innerHTML = `
                <div class="error-message" style="
                    background: #f8d7da;
                    color: #721c24;
                    padding: 1rem;
                    border-radius: 6px;
                    border: 1px solid #f5c6cb;
                    font-family: inherit;
                ">
                    <h3 style="margin-top: 0; color: #721c24;">Erro no Gerador de Equipamentos</h3>
                    <p>${error.message}</p>
                    <button onclick="location.reload()" style="
                        padding: 0.5rem 1rem;
                        background: #721c24;
                        color: white;
                        border: none;
                        border-radius: 4px;
                        cursor: pointer;
                        font-family: inherit;
                    ">🔄 Recarregar</button>
                </div>
            `;
        }
    }
});