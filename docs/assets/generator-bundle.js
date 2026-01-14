/**
 * Myra T20 Generator - Complete Bundle
 * All scripts combined to avoid loading order issues
 * @version 4.0
 */

// ================ generator-utils.js ================
console.log('🔧 Loading GeneratorUtils...');

class GeneratorUtils {
    generateId(length = 8) {
        return Math.random().toString(36).substr(2, length);
    }

    getRandomItem(array) {
        if (!array || array.length === 0) return null;
        return array[Math.floor(Math.random() * array.length)];
    }

    getRandomItems(array, count) {
        if (!array || array.length === 0 || count <= 0) return [];
        const shuffled = [...array].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(count, array.length));
    }

    getRandomKey(obj) {
        const keys = Object.keys(obj);
        if (keys.length === 0) return null;
        return keys[Math.floor(Math.random() * keys.length)];
    }

    capitalize(text) {
        if (!text) return '';
        return text.charAt(0).toUpperCase() + text.slice(1);
    }

    // NEW: Get random attributes (1 or 2)
    getRandomAttributes(attributeData, count = null) {
        const attributes = Object.keys(attributeData);
        if (attributes.length === 0) return [];

        // If count not specified, randomly choose 1 or 2
        const attributeCount = count || (Math.random() > 0.5 ? 1 : 2);

        const shuffled = [...attributes].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(attributeCount, attributes.length));
    }

    // NEW: Format attributes for display
    formatAttributesForCard(attributeKeys, attributeData) {
        if (!Array.isArray(attributeKeys) || attributeKeys.length === 0) return '';

        const abbreviations = attributeKeys.map(key => {
            return attributeData[key]?.abbrev || key.toUpperCase().substr(0, 3);
        });

        return abbreviations.join(' + ');
    }

    // NEW: Format attributes for description
    formatAttributesForDescription(attributeKeys, attributeData) {
        if (!Array.isArray(attributeKeys) || attributeKeys.length === 0) return '';

        const fullNames = attributeKeys.map(key => {
            return attributeData[key]?.full || key;
        });

        if (fullNames.length === 1) {
            return fullNames[0];
        } else if (fullNames.length === 2) {
            return `${fullNames[0]} e ${fullNames[1]}`;
        }

        return fullNames.join(', ');
    }
}

console.log('✅ GeneratorUtils loaded');

// ================ generator-data.js ================
console.log('🗃️ Loading CharacterData...');

const CharacterData = {
    version: '4.0',
    author: 'Jonas "Saint Lemon" Lima',

    races: {
        'aberrante': {
            id: 'aberrante',
            name: 'Aberrante',
            description: 'Um Aberrante',
            hasSubtype: false,
            subtypes: [],
            lore: 'Uma criatura deformada pela corrupção de forças além da compreensão'
        },
        'anão': {
            id: 'anão',
            name: 'Anão',
            description: 'Um Anão',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um resiliente habitante das montanhas e cavernas'
        },
        'centauro': {
            id: 'centauro',
            name: 'Centauro',
            description: 'Um Centauro',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um ser metade humano, metade cavalo das planícies'
        },
        'dampiro': {
            id: 'dampiro',
            name: 'Dampiro',
            description: 'Um Dampiro',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um meio-vampiro com sede de vida e sombras'
        },
        'deva': {
            id: 'deva',
            name: 'Deva',
            description: 'Um Deva',
            hasSubtype: true,
            subtypes: ['Protetor', 'Caído'],
            lore: 'Um ser celestial com propósito divino'
        },
        'draconato': {
            id: 'draconato',
            name: 'Draconato',
            description: 'Um Draconato',
            hasSubtype: true,
            subtypes: [
                'Azul', 'de Cobre', 'Branco', 'de Prata', 'Negro',
                'de Ouro', 'Verde', 'de Mercúrio', 'Vermelho', 'de Bronze'
            ],
            lore: 'Um descendente dos dragões com orgulho ancestral'
        },
        'gnomo': {
            id: 'gnomo',
            name: 'Gnomo',
            description: 'Um Gnomo',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um pequeno inventor curioso e engenhoso'
        },
        'golem': {
            id: 'golem',
            name: 'Golem',
            description: 'Um Golem',
            hasSubtype: false,
            subtypes: [],
            lore: 'Uma construção animada por magia ou ciência'
        },
        'harpia': {
            id: 'harpia',
            name: 'Harpia',
            description: 'Uma Harpia',
            hasSubtype: false,
            subtypes: [],
            lore: 'Uma criatura alada com garras afiadas'
        },
        'humano': {
            id: 'humano',
            name: 'Humano',
            description: 'Um Humano',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um ser versátil e adaptável de Myra'
        },
        'jotum': {
            id: 'jotum',
            name: 'Jotum',
            description: 'Um Jotum',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um gigante das terras geladas'
        },
        'kobold': {
            id: 'kobold',
            name: 'Kobold',
            description: 'Um Kobold',
            hasSubtype: true,
            subtypes: [
                'Azul', 'de Cobre', 'Branco', 'de Prata', 'Negro',
                'de Ouro', 'Verde', 'de Mercúrio', 'Vermelho', 'de Bronze'
            ],
            lore: 'Um pequeno reptiliano astuto e trabalhador'
        },
        'miconideo': {
            id: 'miconideo',
            name: 'Miconídeo',
            description: 'Um Miconídeo',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um ser fúngico da floresta profunda'
        },
        'mirmidone': {
            id: 'mirmidone',
            name: 'Mirmidone',
            description: 'Um Mirmidone',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um guerreiro formiga com disciplina férrea'
        },
        'oni': {
            id: 'oni',
            name: 'Oni',
            description: 'Um Oni',
            hasSubtype: false,
            subtypes: [],
            lore: 'Povo adotado pela Magistrada, guardião dos oásis e conhecimentos perdidos'
        },
        'orque': {
            id: 'orque',
            name: 'Orque',
            description: 'Um Orque',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um guerreiro robusto das terras áridas'
        },
        'paramorfo': {
            id: 'paramorfo',
            name: 'Paramorfo',
            description: 'Um Paramorfo',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um ser que pode mudar de forma'
        },
        'pequenino': {
            id: 'pequenino',
            name: 'Pequenino',
            description: 'Um Pequenino',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um ser minúsculo com grande coragem'
        },
        'plasmoide': {
            id: 'plasmoide',
            name: 'Plasmoide',
            description: 'Um Plasmoide',
            hasSubtype: false,
            subtypes: [],
            lore: 'Uma massa amorfa e gelatinosa que pode se moldar em várias formas'
        },
        'revivido': {
            id: 'revivido',
            name: 'Revivido',
            description: 'Um Revivido',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um ser que retornou da morte'
        },
        'satiro': {
            id: 'satiro',
            name: 'Sátiro',
            description: 'Um Sátiro',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um festivo ser com pernas de cabra'
        },
        'sílfide': {
            id: 'sílfide',
            name: 'Sílfide',
            description: 'Uma Sílfide',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um ser pequeno e mágico das florestas'
        },
        'tritao': {
            id: 'tritao',
            name: 'Tritão',
            description: 'Um Tritão',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um habitante dos mares com afinidade aquática'
        },
        'yokai': {
            id: 'yokai',
            name: 'Yokai',
            description: 'Um Yokai',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um espírito ou criatura sobrenatural'
        },

        // Animorfos (como categoria)
        'animorfo': {
            id: 'animorfo',
            name: 'Animorfo',
            description: 'Um Animorfo',
            hasSubtype: true,
            subtypes: [
                'Adaro [Tubarão]', 'Anatino [Pato]', 'Alarim [Canguru]', 'Anuro [Sapo]',
                'Cerato [Rinoceronte]', 'Elefantino [Loxodonte]', 'Felinato [Gato]',
                'Gnoll [Hiena]', 'Leporim [Coelho]', 'Lupino [Lobo]', 'Kaiman [Crocodilo]',
                'Kappa [Tartaruga]', 'Minotauro [Touro]', 'Naga [Serpente]',
                'Panterino [Leão]', 'Rapinante [Coruja]', 'Sauriano [Lagarto]',
                'Silurim [Peixe]', 'Topolino [Camundongo]', 'Ursino [Urso]',
                'Vanara [Macaco]', 'Vulpino [Raposa]', 'Moreau [Misto]'
            ],
            lore: 'Um ser com características animais'
        },

        // Elfos (como categoria)
        'elfo': {
            id: 'elfo',
            name: 'Elfo',
            description: 'Um Elfo',
            hasSubtype: true,
            subtypes: [
                'da Lua', 'das Estrelas', 'do Eclipse', 'do Mar', 'do Sol'
            ],
            lore: 'Um ser gracioso e longevo da natureza'
        },

        // Goblinoides (raças independentes)
        'gobelim': {
            id: 'gobelim',
            name: 'Gobelim',
            description: 'Um Gobelim',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um goblinoide grande e feroz'
        },
        'hobelim': {
            id: 'hobelim',
            name: 'Hobelim',
            description: 'Um Hobelim',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um goblinoide militarista e disciplinado'
        },
        'manjaléu': {
            id: 'manjaléu',
            name: 'Manjaléu',
            description: 'Um Manjaléu',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um goblinoide grande e sorrateiro'
        },
        'troll': {
            id: 'troll',
            name: 'Troll',
            description: 'Um Troll',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um goblinoide grande com capacidade regenerativa'
        },

        // Híbridos (raças independentes)
        'meio-elfo': {
            id: 'meio-elfo',
            name: 'Meio-Elfo',
            description: 'Um Meio-Elfo',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um descendente de humano e elfo'
        },
        'meio-genio': {
            id: 'meio-genio',
            name: 'Meio-Gênio',
            description: 'Um Meio-Gênio',
            hasSubtype: true,
            subtypes: ['da Água', 'do Ar', 'do Fogo', 'da Terra'],
            lore: 'Um descendente de humano e elemental'
        },
        'meio-orque': {
            id: 'meio-orque',
            name: 'Meio-Orque',
            description: 'Um Meio-Orque',
            hasSubtype: false,
            subtypes: [],
            lore: 'Um descendente de humano e orque'
        }
    },

    classes: {
        'arcanista': {
            id: 'arcanista',
            name: 'Arcanista',
            equipment: ['grimório', 'varinha mágica', 'componentes arcanos'],
            archetypes: [
                'Bruxo',
                'Feiticeiro',
                'Invocador',
                'Mago',
                'Pactuado'
            ]
        },
        'artífice': {
            id: 'artífice',
            name: 'Artífice',
            equipment: ['kit de ferramentas', 'engrenagens mágicas', 'óculos de aumento'],
            archetypes: [
                'Alquimista',
                'Canhoneiro',
                'Engenheiro',
                'Ferreiro de Batalha',
                'Médico',
                'Piloto'
            ]
        },
        'atirador': {
            id: 'atirador',
            name: 'Atirador',
            equipment: ['arma de fogo', 'munição mágica', 'colete à prova de balas'],
            archetypes: [
                'Bucaneiro',
                'Franco-Atirador',
                'Magiatirador',
                'Mosqueteiro',
                'Pistoleiro'
            ]
        },
        'bárbaro': {
            id: 'bárbaro',
            name: 'Bárbaro',
            equipment: ['machado de batalha', 'armadura de peles', 'tatuagens tribais'],
            archetypes: [
                'Abominação',
                'Berserker',
                'Colosso',
                'Conquistador',
                'Gladiador',
                'Tempestuoso',
                'Totêmico'
            ]
        },
        'bardo': {
            id: 'bardo',
            name: 'Bardo',
            equipment: ['instrumento musical', 'adaga cerimonial', 'traje colorido'],
            archetypes: [
                'Apostador',
                'Bailarino',
                'Bufão',
                'Ilusionista',
                'Menestrel',
                'Trovador'
            ]
        },
        'cavaleiro': {
            id: 'cavaleiro',
            name: 'Cavaleiro',
            equipment: ['espada longa', 'escudo', 'armadura pesada'],
            archetypes: [
                'Campeão',
                'Carrasco',
                'Ginete',
                'Paladino',
                'Quebrador de Votos',
                'Samurai',
                'Sentinela'
            ]
        },
        'clérigo': {
            id: 'clérigo',
            name: 'Clérigo',
            equipment: ['símbolo sagrado', 'traje religioso', 'kit de primeiros socorros'],
            archetypes: [
                'Capelão',
                'Frade',
                'Inquisidor',
                'Mártir',
                'Oráculo'
            ]
        },
        'druida': {
            id: 'druida',
            name: 'Druida',
            equipment: ['bastão de madeira', 'bolsa de ervas', 'totem ancestral'],
            archetypes: [
                'Animalista',
                'Elementalista',
                'Fungimante',
                'Herbalista',
                'Xamã'
            ]
        },
        'guerreiro': {
            id: 'guerreiro',
            name: 'Guerreiro',
            equipment: ['espada longa', 'escudo', 'armadura de placas'],
            archetypes: [
                'Arqueiro',
                'Duelista',
                'Encouraçado',
                'Homem de Armas',
                'Lanceiro',
                'Mestre de Batalha',
                'Virtuoso'
            ]
        },
        'ladino': {
            id: 'ladino',
            name: 'Ladino',
            equipment: ['adagas', 'kit de ladrão', 'capuz'],
            archetypes: [
                'Assassino',
                'Detetive',
                'Envenenador',
                'Espião',
                'Ladrão',
                'Partisano',
                'Trapaceiro'
            ]
        },
        'lutador': {
            id: 'lutador',
            name: 'Lutador',
            equipment: ['luvas de combate', 'faixa de honra', 'manoplas'],
            archetypes: [
                'Brigão',
                'Dobrador',
                'Imobilizador',
                'Mestre Bêbado',
                'Monge',
                'Pugilista'
            ]
        },
        'místico': {
            id: 'místico',
            name: 'Místico',
            equipment: ['arma encantada', 'medalhão místico', 'mantos rituais'],
            archetypes: [
                'Avatar',
                'Eco',
                'Lâmina Arcana',
                'Lâmina Amaldiçoada',
                'Psiônico',
                'Rúnico'
            ]
        },
        'nobre': {
            id: 'nobre',
            name: 'Nobre',
            equipment: ['roupas finas', 'anel de selo', 'kit de diplomacia'],
            archetypes: [
                'Aristocrata',
                'Carteador',
                'Comandante',
                'Mafioso',
                'Mercador'
            ]
        },
        'patrulheiro': {
            id: 'patrulheiro',
            name: 'Patrulheiro',
            equipment: ['arco composto', 'mochila de sobrevivência', 'capa de camuflagem'],
            archetypes: [
                'Anátema',
                'Caçador',
                'Caçador de Recompensas',
                'Falcoeiro',
                'Guardião',
                'Treinador'
            ]
        }
    },

    origins: [
        'Acólito', 'Amigo dos Animais', 'Amnésico', 'Aristocrata', 'Artesão',
        'Artista', 'Assistente de Laboratório', 'Batedor', 'Capanga', 'Charlatão',
        'Circense', 'Criminoso', 'Curandeiro', 'Eremita', 'Escravo', 'Estudioso',
        'Fazendeiro', 'Forasteiro', 'Gladiador', 'Guarda', 'Herdeiro', 'Herói Camponês',
        'Marujo', 'Mateiro', 'Membro de Guilda', 'Mercador', 'Minerador', 'Nômade',
        'Pivete', 'Refugiado', 'Seguidor', 'Selvagem', 'Soldado', 'Taverneiro', 'Trabalhador'
    ],

    attributes: {
        'força': { full: 'Força', abbrev: 'FOR' },
        'destreza': { full: 'Destreza', abbrev: 'DES' },
        'constituição': { full: 'Constituição', abbrev: 'CON' },
        'inteligência': { full: 'Inteligência', abbrev: 'INT' },
        'sabedoria': { full: 'Sabedoria', abbrev: 'SAB' },
        'carisma': { full: 'Carisma', abbrev: 'CHA' }
    },

    complications: [
        'ter um Alter-Ego',
        'ter um Formato Anômalo',
        'estar Apaixonado',
        'ser Assombrado',
        'ser Azarado',
        'ser Baixinho',
        'ser Cabeça Quente',
        'ser Caolho',
        'ser Chato',
        'ser Cleptomaníaco',
        'seguir o Código do Anonimato',
        'seguir o Código de Caçador',
        'seguir o Código do Golem',
        'seguir o Código do Herói',
        'seguir o Código de Honra',
        'seguir o Código da Honestidade',
        'seguir o Código de Redenção',
        'seguir o Código da Vassalagem',
        'ser Combalido',
        'ser Covarde',
        'ser Distraído',
        'ter Dupla Personalidade',
        'ser Duro de Ouvido',
        'estar Endividado',
        'ser um Expurgo do Pastor',
        'ser um Expurgo da Ocultista',
        'ser um Expurgo da Navegante',
        'ter um Fetiche',
        'ser Filho do Caos',
        'ter uma Fobia',
        'ser Fracote',
        'ser Franzino',
        'ser Hedonista',
        'ser Hiperfocado',
        'ser Honesto demais',
        'ser Iconoclasta',
        'ser Impulsivo',
        'ser Inculto',
        'ser Indefeso',
        'ser Indolente',
        'ser Ingênuo',
        'ser Matuto',
        'ser Mentiroso',
        'ser Míope',
        'ser Mutilado',
        'ser Paranoico',
        'ter um Ponto Fraco',
        'ser Preguiçoso',
        'ser Procurado',
        'ter um Rival',
        'ser Temeroso',
        'ser Tolo',
        'ser Auxiliado por um Utensílio',
        'ser Vagaro'
    ],

    // Sistema de Devoções
    devotions: {
        'none': {
            id: 'none',
            name: 'Sem devoções',
            description: 'não possui devoções',
            weight: 4 // Maior peso para "nenhuma devoção"
        },
        'random': {
            id: 'random',
            name: 'Devoção Aleatória',
            description: 'com devoção aleatória'
        }
    },

    arcontes: [
        { id: 'acesso', name: 'Acesso', gender: 'o' },
        { id: 'arcanista', name: 'Arcanista', gender: 'a' },
        { id: 'arrebol', name: 'Arrebol', gender: 'e' },
        { id: 'artifice', name: 'Artífice', gender: 'o' },
        { id: 'coletora', name: 'Coletora', gender: 'a' },
        { id: 'farol', name: 'Farol', gender: 'e' },
        { id: 'flagelador', name: 'Flagelador', gender: 'o' },
        { id: 'indomavel', name: 'Indomável', gender: 'a' },
        { id: 'jardineira', name: 'Jardineira', gender: 'a' },
        { id: 'magistrada', name: 'Magistrada', gender: 'a' },
        { id: 'menestrel', name: 'Menestrel', gender: 'o' },
        { id: 'navegante', name: 'Navegante', gender: 'a' },
        { id: 'negociador', name: 'Negociador', gender: 'o' },
        { id: 'ocultista', name: 'Ocultista', gender: 'a' },
        { id: 'pastor', name: 'Pastor', gender: 'o' },
        { id: 'pelegrino', name: 'Pelegrino', gender: 'o' },
        { id: 'superiora', name: 'Superiora', gender: 'a' },
        { id: 'trapaceiro', name: 'Trapaceiro', gender: 'o' },
        { id: 'usurpador', name: 'Usurpador', gender: 'o' },
        { id: 'zelosa', name: 'Zelosa', gender: 'a' },
        { id: 'panteao', name: 'Panteão', gender: 'o' },
    ],

    druidArcontes: [
        'arrebol', 'coletora', 'farol', 'indomavel', 'jardineira', 'navegante', 'pastor', 'panteao'
    ]
};

// ================ ARQUÉTIPO ATRIBUTE WEIGHTING ================

// Mapeamento de atributos preferenciais por arquétipo (ATUALIZADO)
const ArchetypeAttributePreferences = {
    // Arcanista
    'Bruxo': ['inteligência', 'destreza'],
    'Feiticeiro': ['carisma', 'constituição'],
    'Invocador': ['inteligência', 'constituição'],
    'Mago': ['inteligência', 'sabedoria'],
    'Pactuado': ['carisma', 'constituição'],

    // Artífice
    'Alquimista': ['inteligência', 'sabedoria'],
    'Canhoneiro': ['inteligência', 'destreza'],
    'Engenheiro': ['inteligência', 'constituição'],
    'Ferreiro de Batalha': ['inteligência', 'força', 'constituição'],
    'Médico': ['inteligência', 'sabedoria'],
    'Piloto': ['inteligência', 'destreza', 'constituição'],

    // Atirador
    'Magiatirador': ['destreza', 'inteligência', 'carisma'],
    'Bucaneiro': ['destreza', 'força', 'carisma'],
    'Franco-Atirador': ['destreza', 'sabedoria'],
    'Mosqueteiro': ['destreza', 'carisma'],
    'Pistoleiro': ['destreza', 'sabedoria'],

    // Bárbaro
    'Abominação': ['força', 'constituição'],
    'Berserker': ['força', 'constituição'],
    'Colosso': ['força', 'constituição'],
    'Conquistador': ['força', 'carisma'],
    'Gladiador': ['força', 'destreza', 'carisma'],
    'Tempestuoso': ['força', 'sabedoria'],
    'Totêmico': ['força', 'sabedoria'],

    // Bardo
    'Apostador': ['carisma', 'destreza'],
    'Bailarino': ['carisma', 'destreza'],
    'Bufão': ['carisma', 'destreza'],
    'Ilusionista': ['carisma', 'inteligência'],
    'Menestrel': ['carisma', 'sabedoria'],
    'Trovador': ['carisma', 'força'],

    // Cavaleiro
    'Campeão': ['força', 'constituição', 'carisma'],
    'Carrasco': ['força', 'constituição', 'carisma'],
    'Ginete': ['força', 'constituição', 'destreza'],
    'Paladino': ['força', 'constituição', 'carisma'],
    'Quebrador de Votos': ['força', 'constituição', 'inteligência'],
    'Samurai': ['força', 'destreza', 'sabedoria'],
    'Sentinela': ['força', 'constituição'],

    // Clérigo
    'Capelão': ['sabedoria', 'constituição'],
    'Frade': ['sabedoria', 'carisma'],
    'Inquisidor': ['sabedoria', 'força'],
    'Mártir': ['sabedoria', 'constituição'],
    'Oráculo': ['sabedoria', 'carisma'],

    // Druida
    'Animalista': ['sabedoria', 'constituição'],
    'Elementalista': ['sabedoria', 'inteligência'],
    'Herbalista': ['sabedoria', 'inteligência'],
    'Fungimante': ['sabedoria', 'inteligência'],
    'Xamã': ['sabedoria', 'carisma'],

    // Guerreiro
    'Arqueiro': ['destreza', 'constituição'],
    'Duelista': ['destreza', 'carisma'],
    'Encouraçado': ['força', 'constituição'],
    'Homem de Armas': ['força', 'constituição', 'inteligência'],
    'Lanceiro': ['força', 'destreza'],
    'Mestre de Batalha': ['força', 'destreza', 'inteligência'],
    'Virtuoso': ['força', 'destreza', 'constituição'], // ATUALIZADO: força E destreza

    // Ladino
    'Assassino': ['destreza', 'inteligência'],
    'Detetive': ['inteligência', 'sabedoria'],
    'Envenenador': ['destreza', 'inteligência'],
    'Espião': ['destreza', 'carisma'],
    'Ladrão': ['destreza', 'inteligência'],
    'Partisano': ['destreza', 'carisma'],
    'Trapaceiro': ['destreza', 'carisma', 'inteligência'],

    // Lutador
    'Brigão': ['força', 'constituição'],
    'Dobrador': ['destreza', 'sabedoria'],
    'Imobilizador': ['força', 'constituição'],
    'Mestre Bêbado': ['destreza', 'constituição'],
    'Monge': ['destreza', 'sabedoria'],
    'Pugilista': ['força', 'constituição'],

    // Místico
    'Avatar': ['constituição', 'carisma'],
    'Eco': ['força', 'sabedoria'],
    'Lâmina Arcana': ['destreza', 'inteligência'],
    'Lâmina Amaldiçoada': ['força', 'carisma'],
    'Psiônico': ['força', 'inteligência'],
    'Rúnico': ['força', 'sabedoria'],

    // Nobre
    'Aristocrata': ['carisma', 'inteligência'],
    'Carteador': ['inteligência', 'destreza'],
    'Comandante': ['carisma', 'força'],
    'Mafioso': ['inteligência', 'carisma'],
    'Mercador': ['carisma', 'inteligência'],

    // Patrulheiro
    'Anátema': ['destreza', 'sabedoria', 'carisma'],
    'Caçador': ['destreza', 'sabedoria'],
    'Caçador de Recompensas': ['destreza', 'sabedoria', 'inteligência'],
    'Falcoeiro': ['destreza', 'sabedoria'],
    'Guardião': ['destreza', 'sabedoria', 'constituição'],
    'Treinador': ['destreza', 'sabedoria']
};

// Função auxiliar para obter atributos preferenciais do arquétipo
function getPreferredAttributes(archetypeName) {
    return ArchetypeAttributePreferences[archetypeName] || [];
}

// Função para marcar atributos preferenciais no dropdown
function markPreferredAttributesInDropdown(selectId, archetypeName) {
    const select = document.getElementById(selectId);
    if (!select) return;

    const preferredAttrs = getPreferredAttributes(archetypeName);

    // Para cada opção no dropdown
    for (let option of select.options) {
        // Remover marcação anterior
        option.classList.remove('preferred-attr');

        // Verificar se este atributo está na lista de preferidos
        const isPreferred = preferredAttrs.includes(option.value);

        if (isPreferred && option.value !== 'random' && option.value !== 'none') {
            // Adicionar estrela ao texto
            const attrData = CharacterData.attributes[option.value];
            if (attrData) {
                option.textContent = `${attrData.abbrev} ✦`;
            }
            option.classList.add('preferred-attr');
        } else {
            // Restaurar texto original
            if (option.value === 'random') {
                option.textContent = '🎲 Aleatório';
            } else if (option.value === 'none') {
                option.textContent = 'Nenhum';
            } else {
                const attrData = CharacterData.attributes[option.value];
                if (attrData) {
                    option.textContent = attrData.abbrev;
                }
            }
        }
    }
}

// Função para selecionar atributos aleatórios com ponderação
function getWeightedRandomAttributes(archetypeName, count = 2) {
    const preferredAttrs = getPreferredAttributes(archetypeName);
    const allAttrs = Object.keys(CharacterData.attributes);

    // Se não houver preferências definidas, retorna aleatório normal
    if (preferredAttrs.length === 0) {
        const utils = new GeneratorUtils();
        return utils.getRandomItems(allAttrs, count);
    }

    // Criar array com pesos: atributos preferenciais têm peso 3, outros peso 1
    let weightedAttrs = [];

    allAttrs.forEach(attr => {
        const isPreferred = preferredAttrs.includes(attr);

        // Adicionar o atributo múltiplas vezes baseado no peso
        const weight = isPreferred ? 3 : 1;
        for (let i = 0; i < weight; i++) {
            weightedAttrs.push(attr);
        }
    });

    // Selecionar atributos únicos aleatoriamente
    const selected = [];
    const utils = new GeneratorUtils();

    while (selected.length < count && weightedAttrs.length > 0) {
        // Embaralhar array ponderado
        weightedAttrs = [...weightedAttrs].sort(() => Math.random() - 0.5);

        // Pegar o primeiro item
        const attr = weightedAttrs[0];

        // Adicionar se ainda não estiver na lista
        if (!selected.includes(attr)) {
            selected.push(attr);
        }

        // Remover todas as instâncias desse atributo para não repetir
        weightedAttrs = weightedAttrs.filter(a => a !== attr);
    }

    // Garantir que temos exatamente 'count' atributos únicos
    if (selected.length < count) {
        // Adicionar atributos restantes aleatoriamente (garantindo unicidade)
        const remainingAttrs = allAttrs.filter(attr => !selected.includes(attr));
        const additional = utils.getRandomItems(remainingAttrs, count - selected.length);
        selected.push(...additional);
    }

    return selected;
}

console.log('✅ CharacterData loaded');

// ================ generator-storage.js ================
console.log('💾 Loading GeneratorStorage...');

class GeneratorStorage {
    constructor() {
        this.storageKey = 'myraCharacterGenerator';
        this.historyKey = 'myraCharacterHistory';
    }

    saveState(state) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(state));
            return true;
        } catch (e) {
            console.error('Error saving state:', e);
            return false;
        }
    }

    loadState() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error loading state:', e);
            return null;
        }
    }

    clearAll() {
        try {
            localStorage.removeItem(this.storageKey);
            localStorage.removeItem(this.historyKey);
            return true;
        } catch (e) {
            console.error('Error clearing data:', e);
            return false;
        }
    }
}

console.log('✅ GeneratorStorage loaded');

// ================ generator-ui.js ================
console.log('🎨 Loading GeneratorUI...');

class GeneratorUI {
    constructor(data) {
        this.data = data; // Store data reference
    }

    render(data, state) {
        this.data = data; // Update data reference
        const container = document.getElementById('character-generator');
        if (!container) return;

        container.innerHTML = this.getGeneratorHTML(data, state);
    }

    getGeneratorHTML(data, state) {
        return `
            <div class="generator-header">
                <h2>Gerador de Personagens</h2>
                <button class="toggle-controls-btn">
                    <span class="icon">▼</span>
                    <span class="text">Mostrar Controles</span>
                </button>
            </div>
            
            <div class="generator-layout">
                <div class="generator-controls">
                    <div class="controls-grid generator-bundle-controls">
                        ${this.getControlsHTML(data)}
                    </div>
                </div>
                
                <div class="action-buttons generator-bundle-actions">
                    <button id="generate-btn" class="btn btn-primary generate-btn">
                        ✨ Gerar Personagem
                    </button>
                    <button id="save-btn" class="btn btn-secondary save-btn">
                        💾 Salvar
                    </button>
                    <button id="clear-btn" class="btn btn-danger clear-btn">
                        🗑️ Limpar Tudo
                    </button>
                </div>
                
                <div class="output-content" id="output-content">
                    <p class="placeholder">Clique em "Gerar Personagem" para começar!</p>
                </div>
            </div>
        `;
    }

    getControlsHTML(data) {
        return `
            <div class="control-group race-group">
                <h3>🧬 Raça</h3>
                <div class="control-row">
                    <select id="race-select" class="form-select">
                        <option value="random">🎲 Aleatório</option>
                        ${Object.values(data.races).map(race =>
            `<option value="${race.id}">${race.name}</option>`
        ).join('')}
                    </select>
                    <button class="lock-btn" data-field="race" title="Travar/Desbloquear raça">🔓</button>
                </div>
                
                <div id="subtype-container" class="subtype-container" style="display: none;">
                    <label for="subtype-select">Sub-tipo:</label>
                    <div class="control-row">
                        <select id="subtype-select" class="form-select">
                            <option value="random">🎲 Aleatório</option>
                        </select>
                        <button class="lock-btn" data-field="subtype" title="Travar/Desbloquear sub-tipo">🔓</button>
                    </div>
                </div>
            </div>
            
            <div class="control-group class-group">
                <h3>⚔️ Classe</h3>
                <div class="control-row">
                    <select id="class-select" class="form-select">
                        <option value="random">🎲 Aleatório</option>
                        ${Object.values(data.classes).map(cls =>
            `<option value="${cls.id}">${cls.name}</option>`
        ).join('')}
                    </select>
                    <button class="lock-btn" data-field="class" title="Travar/Desbloquear classe">🔓</button>
                </div>
                
                <div id="archetype-container" class="archetype-container" style="display: block;">
                    <label for="archetype-select">Arquétipo:</label>
                    <div class="control-row">
                        <select id="archetype-select" class="form-select">
                            <option value="random">🎲 Aleatório</option>
                        </select>
                        <button class="lock-btn" data-field="archetype" title="Travar/Desbloquear arquétipo">🔓</button>
                    </div>
                </div>
            </div>
            
            <div class="control-group origin-group">
                <h3>🎭 Origem</h3>
                <div class="control-row">
                    <select id="origin-select" class="form-select">
                        <option value="random">🎲 Aleatório</option>
                        ${data.origins.map(origin =>
            `<option value="${origin}">${origin.charAt(0).toUpperCase() + origin.slice(1)}</option>`
        ).join('')}
                    </select>
                    <button class="lock-btn" data-field="origin" title="Travar/Desbloquear origem">🔓</button>
                </div>
            </div>
            
            <div class="control-group attribute-group">
                <h3>🎯 Foco em Atributo(s)</h3>
                <div class="dual-attribute-selector">
                    <div class="attribute-row">
                        <div class="attribute-field">
                            <label class="attribute-label" for="primary-attribute-select">Atributo Primário:</label>
                            <div class="control-row">
                                <select id="primary-attribute-select" class="attribute-select">
                                    <option value="random">🎲 Aleatório</option>
                                    ${Object.entries(data.attributes).map(([key, attr]) =>
            `<option value="${key}">${attr.abbrev}</option>`
        ).join('')}
                                </select>
                                <button class="attribute-lock-btn" data-field="primary-attribute" title="Travar/Desbloquear atributo primário">🔓</button>
                            </div>
                        </div>
                        
                        <div class="attribute-field">
                            <label class="attribute-label" for="secondary-attribute-select">Atributo Secundário:</label>
                            <div class="control-row">
                                <select id="secondary-attribute-select" class="attribute-select">
                                <option value="random">🎲 Aleatório</option>   
                                <option value="none">Nenhum</option>
                                    ${Object.entries(data.attributes).map(([key, attr]) =>
            `<option value="${key}">${attr.abbrev}</option>`
        ).join('')}
                                </select>
                                <button class="attribute-lock-btn" data-field="secondary-attribute" title="Travar/Desbloquear atributo secundário">🔓</button>
                            </div>
                        </div>
                    </div>
                    <span class="attribute-helper-text">Escolha até 2 atributos diferentes. O secundário pode ser "Nenhum".</span>
                </div>
            </div>

            <div class="control-group devotion-group">
                <h3>🙏 Devoção</h3>
                <div class="control-row">
                    <select id="devotion-select" class="form-select">
                        <option value="random">🎲 Aleatório</option>
                        <option value="none">Sem devoções</option>
                        ${data.arcontes.map(arconte =>
            `<option value="${arconte.id}">${arconte.gender} ${arconte.name}</option>`
        ).join('')}
                    </select>
                    <button class="lock-btn" data-field="devotion" title="Travar/Desbloquear devoção">🔓</button>
                </div>
                <span class="attribute-helper-text">Proporção 4:1: 80% sem devoções, 20% com devoção aleatória</span>
            </div>

            <div class="control-group complication-group">
                <h3>⚠️ Complicação</h3>
                <div class="control-row">
                    <select id="complication-select" class="form-select">
                        <option value="random">🎲 Aleatório</option>
                        ${data.complications.map(comp =>
            `<option value="${comp}">${comp.charAt(0).toUpperCase() + comp.slice(1)}</option>`
        ).join('')}
                    </select>
                    <button class="lock-btn" data-field="complication" title="Travar/Desbloquear complicação">🔓</button>
                </div>
            </div>
        `;
    }

    getActionButtonsHTML() {
        return `
            <div class="action-buttons">
                <button id="generate-btn" class="btn btn-primary generate-btn">
                    ✨ Gerar Personagem
                </button>
                <button id="save-btn" class="btn btn-secondary save-btn">
                    💾 Salvar
                </button>
                <button id="clear-btn" class="btn btn-danger clear-btn">
                    🗑️ Limpar Tudo
                </button>
            </div>
        `;
    }

    displayCharacter(character) {
        const output = document.getElementById('output-content');
        if (!output) return;

        output.innerHTML = this.getCharacterCardHTML(character);
    }

    getCharacterCardHTML(character) {
        // Format attributes for card display
        let focusDisplay = '';
        if (Array.isArray(character.focus) && character.focus.length > 0) {
            const abbreviations = character.focus.map(attrKey => {
                const attr = this.data.attributes[attrKey];
                return attr ? attr.abbrev : attrKey.toUpperCase().substr(0, 3);
            });
            focusDisplay = abbreviations.join(' + ');
        } else if (character.focus) {
            const attr = this.data.attributes[character.focus];
            focusDisplay = attr ? attr.abbrev : character.focus.toUpperCase().substr(0, 3);
        }

        // Extrair itens de equipamento se disponível
        let equipmentItems = [];
        let inventoryItems = [];
        let moneyDisplay = '';
        let containerName = '';

        // IMPORTANTE: Garantir que temos acesso ao equipmentGenerator
        // Método 1: Verificar se está disponível globalmente
        if (character.equipmentData && character.equipmentData.description) {
            if (window.unifiedGenerator && typeof window.unifiedGenerator.extractEquipmentFromDescription === 'function') {
                // Usar o método global se disponível
                equipmentItems = window.unifiedGenerator.extractEquipmentFromDescription(
                    character.equipmentData.description
                );
            }
            // Método 2: Se não tiver o método global, usar fallback manual
            else if (equipmentItems.length === 0 && character.equipmentData.description) {
                equipmentItems = this.extractEquipmentItemsManually(character.equipmentData.description);
            }
        }

        if (character.inventoryData) {
            inventoryItems = character.inventoryData.items || [];
            moneyDisplay = character.inventoryData.money?.formatted || '';
            containerName = character.inventoryData.container || '';
        }

        return `
            <div class="character-card" id="character-sheet" data-export>
                <div class="character-card-header">
                    <h3>${character.race.name}${character.race.subtype ? ` ${character.race.subtype}` : ''}</h3>
                    <span class="character-class">${character.class.name}${character.class.archetype ? ` • ${character.class.archetype}` : ''}</span>
                </div>

                <div class="character-description">
                    <strong>📝 Descrição Completa</strong>
                    <blockquote class="description-text">
                        <p>${character.description}</p>
                    </blockquote>
                </div>
                
                <div class="character-card-body two-column-layout">
                    <div class="column left-column">
                        <div class="column-content">
                            <div class="character-field">
                                <span class="field-label">🎭 Origem</span>
                                <span class="field-value">${character.origin}</span>
                            </div>
                            
                            <div class="character-field">
                                <span class="field-label">🎯 Foco em Atributo(s)</span>
                                <span class="field-value">${focusDisplay}</span>
                            </div>
                            
                            <div class="character-field">
                                <span class="field-label">🙏 Devoção</span>
                                <span class="field-value">${character.devotionDisplay || 'Sem devoções'}</span>
                            </div>

                            <div class="character-field">
                                <span class="field-label">⚠️ Complicação</span>
                                <span class="field-value">${character.complication}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="column right-column">
                        <div class="column-content">
                            <!-- EQUIPAMENTO -->
                            ${equipmentItems.length > 0 ? `
                            <div class="character-field">
                                <span class="field-label">⚔️ Equipamento (${equipmentItems.length})</span>
                                <span class="field-value">
                                    <ul class="equipment-list">
                                        ${equipmentItems.map(item => `<li>${item}</li>`).join('')}
                                    </ul>
                                </span>
                            </div>
                            ` : '<div class="character-field"><span class="field-label">⚔️ Equipamento</span><span class="field-value">Nenhum</span></div>'}
                            
                            <!-- INVENTÁRIO -->
                            ${inventoryItems.length > 0 ? `
                            <div class="character-field">
                                <span class="field-label">🎒 Inventário (${inventoryItems.length})</span>
                                <span class="field-value">
                                    ${containerName ? `<div><strong>Container:</strong> ${containerName}</div>` : ''}
                                    <ul class="inventory-list">
                                        ${inventoryItems.map(item => `<li>${item}</li>`).join('')}
                                    </ul>
                                </span>
                            </div>
                            ` : '<div class="character-field"><span class="field-label">🎒 Inventário</span><span class="field-value">Vazio</span></div>'}
                            
                            <!-- DINHEIRO -->
                            ${moneyDisplay ? `
                            <div class="character-field money-section adventurer-money">
                                <span class="field-label">💰 Dinheiro</span>
                                <div class="field-value money-breakdown">
                                    <div><strong>${moneyDisplay}</strong></div>
                                    <div>Total em prata: ${character.inventoryData.money.totalFlorins.toFixed(1)} Florins</div>
                                </div>
                            </div>
                            ` : '<div class="character-field"><span class="field-label">💰 Dinheiro</span><span class="field-value">Nenhum</span></div>'}
                        </div>
                    </div>
                </div>

                <div class="character-card-footer">
                    <div class="character-actions">
                        <div class="character-buttons">
                            <!-- Copiar -->
                            <button onclick="navigator.clipboard.writeText('${character.description.replace(/'/g, "\\'")}')" 
                                    class="btn btn-small">
                                📋 Copiar Descrição
                            </button>
                            
                            <!-- Exportar -->
                            <div class="export-menu">
                                <button id="export-btn" class="btn btn-small">📤 Exportar</button>

                                <div class="export-dropdown" id="export-dropdown">
                                    <button data-export="pdf">📄 PDF</button>
                                    <button data-export="png">🖼️ Imagem</button>
                                    <button data-export="json">🧬 JSON</button>
                                </div>
                            </div>
                        </div>

                        <small class="character-id">ID: ${character.id}</small>
                    </div>
                </div>
            </div>
        `;
    }

    extractEquipmentItemsManually(description) {
        if (!description) return [];

        // Casos especiais primeiro
        if (description.includes('armas naturais')) return ['Armas naturais'];
        if (description.includes('armas improvisadas')) return ['Armas improvisadas'];
        if (description.includes('nenhuma arma')) return ['Nenhuma arma'];
        if (description.includes('Manoplas')) return ['Manoplas'];
        if (description.includes('Soqueiras')) return ['Soqueiras'];
        if (description.includes('Tatuagens Místicas')) return ['Tatuagens Místicas'];

        // Remove "usando" ou "usa" do início
        let cleanDesc = description.replace(/^(usando|usa)\s+/i, '').trim();

        // Remove "Um [Classe]" se ainda estiver no começo
        cleanDesc = cleanDesc.replace(/^Um\s+[^\s]+\s+/, '').trim();

        // Se for "em cada mão", trata como item duplicado
        if (cleanDesc.includes(' em cada mão')) {
            const item = cleanDesc.replace(' em cada mão', '').trim();
            // Remove artigo se houver
            const cleanItem = item.replace(/^(um|uma)\s+/i, '').trim();
            const capitalized = cleanItem.charAt(0).toUpperCase() + cleanItem.slice(1);
            return [`${capitalized} 2x`];
        }

        // Divide por " e " para múltiplos itens
        const parts = cleanDesc.split(' e ');
        const items = [];

        for (let part of parts) {
            // Remove artigo "um/uma" se presente
            let item = part.replace(/^(um|uma)\s+/i, '').trim();

            if (!item || item === '') continue;

            // Capitalizar primeira letra
            item = item.charAt(0).toUpperCase() + item.slice(1);

            items.push(item);
        }

        return items;
    }

    showMessage(text, type = 'info') {
        alert(`[${type.toUpperCase()}] ${text}`);
    }
}

console.log('✅ GeneratorUI loaded');

// ================ generator.js (Main class) ================
console.log('🚀 Loading CharacterGenerator...');

class CharacterGenerator {
    constructor() {
        this.data = CharacterData;
        this.ui = new GeneratorUI(this.data); // Pass data to UI
        this.storage = new GeneratorStorage();
        this.utils = new GeneratorUtils();

        this.equipmentGenerator = null;
        this.initializeEquipmentGenerator();

        this.state = {
            currentCharacter: null,
            history: [],
            locks: {
                race: false,
                class: false,
                origin: false,
                focus: false,
                complication: false,
                subtype: false,
                archetype: false,
                'primary-attribute': false,
                'secondary-attribute': false,
                devotion: false
            },
            lockedValues: {},
            config: {
                version: '4.0',
                author: 'Jonas "Saint Lemon" Lima'
            }
        };
    }

    initializeEquipmentGenerator() {
        try {
            // Verificar se o UnifiedGenerator está disponível
            if (typeof window.UnifiedEquipmentGenerator !== 'undefined') {
                this.equipmentGenerator = new window.UnifiedEquipmentGenerator(window.UnifiedEquipmentData);
                console.log('✅ Equipment generator integrated successfully');
            } else {
                console.warn('⚠️ Equipment generator not available - equipment will not be generated');
            }
        } catch (error) {
            console.error('❌ Error initializing equipment generator:', error);
        }
    }

    init() {
        console.log('🧬 Initializing Myra T20 Character Generator');

        // Load saved state
        const savedState = this.storage.loadState();
        if (savedState) {
            this.state.history = savedState.history || [];
            this.state.locks = savedState.locks || this.state.locks;
            this.state.lockedValues = savedState.lockedValues || {};
        }

        // Render the generator UI
        const container = document.getElementById('character-generator');
        if (container) {
            this.ui.render(this.data, this.state);
            this.setupEventListeners();
            this.updateHistoryDisplay();

            // Initialize dropdowns with a slight delay to ensure DOM is ready
            setTimeout(() => {
                // Initialize race dropdown
                const raceSelect = document.getElementById('race-select');
                if (raceSelect) {
                    this.handleRaceChange(raceSelect.value);
                }

                // Initialize class dropdown
                const classSelect = document.getElementById('class-select');
                if (classSelect) {
                    this.handleClassChange(classSelect.value);
                }

                // Apply any locked values
                this.applyLockedValues();

                // Initialize attribute dependencies
                this.setupAttributeDependencies();

                // Initialize attribute dropdowns based on saved state
                this.initializeAttributeDropdowns();

                // Inicializar seletor de devoções
                this.updateDevotionSelect();

                this.toggleControls();
            }, 100);

            console.log('✅ Generator initialized successfully');
        } else {
            console.log('ℹ️ No generator container found on this page');
        }
    }

    // Função auxiliar para verificar se uma classe precisa de devoção obrigatória
    isDivineClass(classId, archetypeId = null) {
        const isCleric = classId === 'clérigo';
        const isPaladin = classId === 'cavaleiro' && archetypeId &&
            (archetypeId === 'Paladino' || archetypeId === 'Carrasco');

        const isDruid = classId === 'druida';

        // Base: tudo liberado
        let options = [...this.data.arcontes];

        // Druida
        if (isDruid) {
            options = options.filter(a =>
                this.data.druidArcontes.includes(a.id)
            );
        }

        // Classes que exigem devoção
        const requiresDevotion = isCleric || isPaladin || isDruid;

        return {
            requiresDevotion,
            options
        };
    }

    updateDevotionSelect() {
        const classSelect = document.getElementById('class-select');
        const archetypeSelect = document.getElementById('archetype-select');
        const devotionSelect = document.getElementById('devotion-select');

        if (!classSelect || !devotionSelect) return;

        const classId = classSelect.value;
        const archetypeId = archetypeSelect?.value;

        const { requiresDevotion, options } =
            this.isDivineClass(classId, archetypeId);

        devotionSelect.innerHTML = '';

        // Sempre permitir aleatório
        devotionSelect.innerHTML += `
    <option value="random">🎲 Aleatório</option>
  `;

        // Só mostra "Sem devoções" se permitido
        if (!requiresDevotion) {
            devotionSelect.innerHTML += `
      <option value="none">Sem devoções</option>
    `;
        }

        options.forEach(arconte => {
            const name =
                classId === 'druida' && arconte.id === 'panteao'
                    ? 'Natureza'
                    : arconte.name;

            devotionSelect.innerHTML += `
      <option value="${arconte.id}">
        ${name}
      </option>
    `;
        });

        // Segurança: se algo inválido estava selecionado
        if (requiresDevotion && devotionSelect.value === 'none') {
            devotionSelect.value = 'random';
        }
    }

    // Adicionar este método à classe CharacterGenerator
    updateAttributeMarkings() {
        const archetypeSelect = document.getElementById('archetype-select');
        if (!archetypeSelect) return;

        const archetype = archetypeSelect.value;

        // Limpar marcações anteriores
        const primarySelect = document.getElementById('primary-attribute-select');
        const secondarySelect = document.getElementById('secondary-attribute-select');

        if (archetype !== 'random') {
            // Marcar atributos preferenciais nos dropdowns
            markPreferredAttributesInDropdown('primary-attribute-select', archetype);
            markPreferredAttributesInDropdown('secondary-attribute-select', archetype);
        } else {
            // Limpar marcações quando arquétipo é aleatório
            if (primarySelect) {
                for (let option of primarySelect.options) {
                    option.classList.remove('preferred-attr');
                    // Restaurar texto original
                    if (option.value === 'random') {
                        option.textContent = '🎲 Aleatório';
                    } else if (option.value === 'none') {
                        option.textContent = 'Nenhum';
                    } else {
                        const attrData = this.data.attributes[option.value];
                        if (attrData) {
                            option.textContent = attrData.abbrev;
                        }
                    }
                }
            }

            if (secondarySelect) {
                for (let option of secondarySelect.options) {
                    option.classList.remove('preferred-attr');
                    // Restaurar texto original
                    if (option.value === 'random') {
                        option.textContent = '🎲 Aleatório';
                    } else if (option.value === 'none') {
                        option.textContent = 'Nenhum';
                    } else {
                        const attrData = this.data.attributes[option.value];
                        if (attrData) {
                            option.textContent = attrData.abbrev;
                        }
                    }
                }
            }
        }
    }

    initializeAttributeDropdowns() {
        // If we have saved focus values, apply them
        if (this.state.lockedValues['primary-attribute'] || this.state.lockedValues['secondary-attribute']) {
            const primarySelect = document.getElementById('primary-attribute-select');
            const secondarySelect = document.getElementById('secondary-attribute-select');

            if (primarySelect && this.state.lockedValues['primary-attribute']) {
                primarySelect.value = this.state.lockedValues['primary-attribute'];
            }

            if (secondarySelect && this.state.lockedValues['secondary-attribute']) {
                secondarySelect.value = this.state.lockedValues['secondary-attribute'];
            }

            this.updateAttributeDependencies();
        }
    }

    setupEventListeners() {
        // Generate button
        document.addEventListener('click', (e) => {
            if (e.target.matches('#generate-btn, .generate-btn')) {
                e.preventDefault();
                console.log('Generate button clicked');
                this.generate();
            }

            // Lock buttons
            if (e.target.matches('.lock-btn')) {
                const field = e.target.dataset.field;
                if (field) this.toggleLock(field);
            }

            // Attribute lock buttons
            if (e.target.matches('.attribute-lock-btn')) {
                const field = e.target.dataset.field;
                if (field) this.toggleLock(field);
            }

            // Save button
            if (e.target.matches('#save-btn, .save-btn')) {
                e.preventDefault();
                this.saveCurrent();
            }

            // Clear button
            if (e.target.matches('#clear-btn, .clear-btn')) {
                e.preventDefault();
                this.clearAll();
            }

            // Toggle controls button
            if (e.target.closest('.toggle-controls-btn')) {
                e.preventDefault();
                this.toggleControls();
            }

            // Atalhos de teclado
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
        });

        // Dropdown change handlers
        document.addEventListener('change', (e) => {
            if (e.target.id === 'race-select') {
                this.handleRaceChange(e.target.value);
            }
            if (e.target.id === 'class-select') {
                this.handleClassChange(e.target.value);
                this.updateAttributeMarkings();
            }
            if (e.target.id === 'archetype-select') {
                this.updateDevotionSelect();
                this.updateAttributeMarkings();
            }
            if (e.target.id === 'primary-attribute-select') {
                this.handlePrimaryAttributeChange(e.target.value);
            }
            if (e.target.id === 'secondary-attribute-select') {
                this.handleSecondaryAttributeChange(e.target.value);
            }
        });
    }

    setupAttributeSelection() {
        // Handle attribute button clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('.attr-btn')) {
                this.toggleAttribute(e.target.dataset.attr);
            }

            // Remove attribute button
            if (e.target.matches('.remove-attr')) {
                const attr = e.target.dataset.attr;
                this.removeAttribute(attr);
            }
        });

        // Update attribute buttons based on locked state
        this.updateAttributeButtons();
    }

    toggleAttribute(attrKey) {
        const focusInput = document.getElementById('focus-input');
        const selectedAttrsContainer = document.getElementById('selected-attributes');

        if (!focusInput || !selectedAttrsContainer) return;

        let currentAttrs = JSON.parse(focusInput.value || '[]');

        // If attribute is already selected, remove it
        if (currentAttrs.includes(attrKey)) {
            currentAttrs = currentAttrs.filter(a => a !== attrKey);
        } else {
            // If not selected, add it (max 2)
            if (currentAttrs.length < 2) {
                currentAttrs.push(attrKey);
            } else {
                // If already have 2, replace the first one
                currentAttrs.shift();
                currentAttrs.push(attrKey);
            }
        }

        // Update hidden input
        focusInput.value = JSON.stringify(currentAttrs);

        // Update display
        this.updateAttributeDisplay(currentAttrs);
    }

    removeAttribute(attrKey) {
        const focusInput = document.getElementById('focus-input');
        if (!focusInput) return;

        let currentAttrs = JSON.parse(focusInput.value || '[]');
        currentAttrs = currentAttrs.filter(a => a !== attrKey);

        focusInput.value = JSON.stringify(currentAttrs);
        this.updateAttributeDisplay(currentAttrs);
    }

    updateAttributeDisplay(attributeKeys) {
        const container = document.getElementById('selected-attributes');
        if (!container) return;

        if (!Array.isArray(attributeKeys) || attributeKeys.length === 0) {
            container.innerHTML = '<span class="placeholder">Nenhum atributo selecionado</span>';
            return;
        }

        container.innerHTML = attributeKeys.map(attrKey => {
            const attrData = this.data.attributes[attrKey];
            if (!attrData) return '';

            return `
                <span class="selected-attribute">
                    ${attrData.abbrev}
                    <button type="button" class="remove-attr" data-attr="${attrKey}" title="Remover">×</button>
                </span>
            `;
        }).join('');
    }

    updateAttributeButtons() {
        // Update button states based on locked status
        const attrButtons = document.querySelectorAll('.attr-btn');
        const focusInput = document.getElementById('focus-input');

        if (!attrButtons.length || !focusInput) return;

        const isLocked = this.state.locks.focus;
        const currentAttrs = JSON.parse(focusInput.value || '[]');

        attrButtons.forEach(button => {
            const attrKey = button.dataset.attr;
            const isSelected = currentAttrs.includes(attrKey);

            button.disabled = isLocked;
            button.classList.toggle('selected', isSelected);
        });
    }

    applyLockedValues() {
        // Apply locked values to dropdowns
        Object.keys(this.state.lockedValues).forEach(field => {
            if (this.state.locks[field]) {
                const select = document.getElementById(`${field}-select`);
                if (select) {
                    select.value = this.state.lockedValues[field];
                    select.disabled = true;
                    select.classList.add('locked');

                    // Update lock button state
                    const lockBtn = document.querySelector(`.lock-btn[data-field="${field}"]`) ||
                        document.querySelector(`.attribute-lock-btn[data-field="${field}"]`);
                    if (lockBtn) {
                        lockBtn.textContent = '🔒';
                        lockBtn.classList.add('locked');
                    }
                }
            }
        });
    }

    getSelectedDevotion() {
        const select = document.getElementById('devotion-select');
        if (!select) return 'random';

        // Se a devoção está bloqueada, retorna o valor bloqueado
        if (this.state.locks.devotion && this.state.lockedValues.devotion) {
            return this.state.lockedValues.devotion;
        }

        const value = select.value;

        // Se for aleatório, processa de acordo com a classe e arquétipo
        if (value === 'random') {
            const classSelect = document.getElementById('class-select');
            const archetypeSelect = document.getElementById('archetype-select');
            const classId = classSelect ? classSelect.value : '';
            const archetypeId = archetypeSelect ? archetypeSelect.value : null;
            return this.getRandomDevotionForClass(classId, archetypeId);
        }

        return value;
    }

    getRandomDevotion() {
        // Proporção 4:1 - 80% chance sem devoções, 20% chance com um arconte aleatório
        const random = Math.random();

        if (random < 0.8) { // 80% de chance
            return 'none';
        } else { // 20% de chance
            const randomIndex = Math.floor(Math.random() * this.data.arcontes.length);
            return this.data.arcontes[randomIndex].id;
        }
    }

    getRandomDevotionForClass(classId, archetypeId) {
        const { requiresDevotion, options } = this.isDivineClass(classId, archetypeId);

        // Se não requer devoção, usar proporção 4:1
        if (!requiresDevotion) {
            const random = Math.random();
            if (random < 0.8) {
                return 'none';
            } else {
                // Escolher um arconte aleatório da lista completa
                const randomIndex = Math.floor(Math.random() * this.data.arcontes.length);
                return this.data.arcontes[randomIndex].id;
            }
        }

        // Para classes que requerem devoção, escolher aleatoriamente entre as opções permitidas
        if (options.length === 0) {
            const randomIndex = Math.floor(Math.random() * this.data.arcontes.length);
            return this.data.arcontes[randomIndex].id;
        }

        const randomIndex = Math.floor(Math.random() * options.length);
        return options[randomIndex].id;
    }

    formatDevotionForDisplay(devotionId, classId) {
        if (devotionId === 'none') {
            return 'Sem devoções';
        }

        const arconte = this.data.arcontes.find(a => a.id === devotionId);
        if (!arconte) return 'Devoção desconhecida';

        if (classId === 'druida' && devotionId === 'panteao') {
            return 'devoto da Natureza';
        }

        // Formata com artigo correto: "do Acesso", "da Arcanista", "de Arrebol"
        if (arconte.gender === 'o') {
            return `devoto do ${arconte.name}`;
        } else if (arconte.gender === 'a') {
            return `devoto da ${arconte.name}`;
        } else if (arconte.gender === 'e') {
            return `devoto de ${arconte.name}`;
        }

        return `devoto de ${arconte.name}`;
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
                text.textContent = 'Ocultar';
            } else {
                icon.textContent = '▼';
                text.textContent = 'Mostrar';
            }
        }
    }

    generate() {
        console.log('✨ Generating new character...');

        // Get the selected/generated values
        const race = this.getSelectedValue('race');
        const charClass = this.getSelectedValue('class');
        const origin = this.getSelectedValue('origin');
        const focus = this.getSelectedValue('focus');
        const complication = this.getSelectedValue('complication');

        // Handle archetype
        let archetype = null;
        const archetypeSelect = document.getElementById('archetype-select');
        if (archetypeSelect) {
            const archetypeValue = archetypeSelect.value;
            console.log('Archetype select value:', archetypeValue);
            if (this.state.locks.archetype && this.state.lockedValues.archetype) {
                archetype = this.state.lockedValues.archetype;
            } else if (archetypeValue === 'random') {
                const classData = this.data.classes[charClass];
                if (classData && classData.archetypes && classData.archetypes.length > 0) {
                    archetype = this.utils.getRandomItem(classData.archetypes);
                }
            } else {
                archetype = archetypeValue;
            }
        }

        console.log('Archetype select value:', archetype);

        // Verificar se a classe exige devoção ANTES de obter a devoção
        const { requiresDevotion } = this.isDivineClass(charClass, archetype);
        let devotion = this.getSelectedDevotion();

        // E a devoção for "none" ou "random", substituir por devoção apropriada
        if (requiresDevotion && (devotion === 'none' || devotion === 'random')) {
            console.log(`Classe divina detectada (${charClass} ${archetype}), garantindo devoção...`);
            devotion = this.getRandomDevotionForClass(charClass, archetype);

            // Verificação extra: garantir que não seja 'none'
            if (devotion === 'none') {
                // Forçar um arconte aleatório da lista completa
                const randomIndex = Math.floor(Math.random() * this.data.arcontes.length);
                devotion = this.data.arcontes[randomIndex].id;
                console.log(`Devoção corrigida de 'none' para: ${devotion}`);
            }
        }

        console.log('Selected values:', { race, charClass, archetype, origin, focus, complication, devotion });

        // Handle subtype
        let subtype = null;
        if (race && race !== 'random') {
            const raceSelect = document.getElementById('race-select');
            const subtypeSelect = document.getElementById('subtype-select');

            if (raceSelect && subtypeSelect) {
                const currentRaceValue = raceSelect.value;
                const currentSubtypeValue = subtypeSelect.value;

                raceSelect.value = race;
                this.handleRaceChange(race);

                if (this.state.locks.subtype && this.state.lockedValues.subtype) {
                    subtype = this.state.lockedValues.subtype;
                } else if (subtypeSelect.value === 'random') {
                    const raceData = this.data.races[race];
                    if (raceData && raceData.hasSubtype && raceData.subtypes) {
                        subtype = this.utils.getRandomItem(raceData.subtypes);
                    }
                } else {
                    subtype = subtypeSelect.value;
                }

                raceSelect.value = currentRaceValue;
                this.handleRaceChange(currentRaceValue);
                subtypeSelect.value = currentSubtypeValue;
            }
        } else {
            subtype = this.getSelectedValue('subtype');
        }

        // Generate character object
        const character = this.generateCharacter(race, subtype, charClass, archetype, origin, focus, complication, devotion);

        // Update state
        this.state.currentCharacter = character;

        // Expose current character globally for access
        window.unifiedGenerator = window.unifiedGenerator || {};
        window.unifiedGenerator.currentCharacter = character;

        // Display character
        this.ui.displayCharacter(character);

        // Setup export menu
        if (window.setupExportMenu) {
            window.setupExportMenu();
        }

        // Save state
        this.saveState();
    }

    generateCharacter(race, subtype, charClass, archetype, origin, focus, complication, devotion) {
        const raceData = this.data.races[race];
        const classData = this.data.classes[charClass];

        // Handle subtype
        let finalSubtype = null;
        if (raceData && raceData.hasSubtype && raceData.subtypes && raceData.subtypes.length > 0) {
            if (subtype && subtype !== 'random') {
                finalSubtype = subtype;
            } else {
                finalSubtype = this.utils.getRandomItem(raceData.subtypes);
            }
        } else {
            finalSubtype = null;
        }

        // Handle archetype
        let finalArchetype = null;
        if (classData && classData.archetypes && classData.archetypes.length > 0) {
            if (archetype && archetype !== 'random') {
                finalArchetype = archetype;
            } else {
                finalArchetype = this.utils.getRandomItem(classData.archetypes);
            }
        }

        // Handle focus - ensure it's an array
        let focusArray = [];
        if (Array.isArray(focus)) {
            focusArray = focus.filter(attr => attr && attr !== 'random' && attr !== 'none');
        } else if (focus) {
            focusArray = [focus];
        }

        // If no focus selected, get random
        if (focusArray.length === 0) {
            focusArray = this.getRandomValue('focus');
        }

        // Processa a devoção
        let devotionDisplay = '';
        let devotionData = null;

        if (devotion === 'none') {
            devotionDisplay = 'Sem devoções';
            devotionData = { id: 'none', name: 'Sem devoções' };
        } else {
            const arconte = this.data.arcontes.find(a => a.id === devotion);
            if (arconte) {
                devotionDisplay = this.formatDevotionForDisplay(devotion, charClass, archetype);
                devotionData = arconte;
            }
        }

        // ================ GERAR EQUIPAMENTO E INVENTÁRIO ================
        let equipmentData = null;
        let inventoryData = null;
        let fullDescription = '';

        if (this.equipmentGenerator) {
            try {
                // Mapear classe para o formato do equipment-generator
                const equipmentClassId = this.mapClassToEquipmentId(charClass);

                // Gerar equipamento completo
                const completeResult = this.equipmentGenerator.generateComplete(
                    equipmentClassId,
                    { includeEquipment: true },
                    finalArchetype
                );

                equipmentData = completeResult.equipment;
                inventoryData = completeResult.inventory;

                // Construir descrição completa combinada
                fullDescription = this.buildCompleteDescription(
                    raceData,
                    finalSubtype,
                    classData,
                    finalArchetype,
                    origin,
                    focusArray,
                    complication,
                    devotionDisplay,
                    completeResult
                );

            } catch (error) {
                console.error('❌ Error generating equipment:', error);
                // Fallback para descrição sem equipamento
                fullDescription = this.buildBasicDescription(
                    raceData,
                    finalSubtype,
                    classData,
                    finalArchetype,
                    origin,
                    focusArray,
                    complication
                );
            }
        } else {
            // Se não tiver gerador de equipamento, use apenas a descrição básica
            fullDescription = this.buildBasicDescription(
                raceData,
                finalSubtype,
                classData,
                finalArchetype,
                origin,
                focusArray,
                complication
            );
        }

        // Generate equipment fallback
        const equipment = classData.equipment || ['equipamento básico'];

        return {
            id: this.utils.generateId(),
            timestamp: new Date().toISOString(),
            race: {
                id: race,
                name: raceData.name,
                subtype: finalSubtype
            },
            class: {
                id: charClass,
                name: classData.name,
                archetype: finalArchetype
            },
            origin: origin,
            focus: focusArray,
            devotion: devotionData,
            devotionDisplay: devotionDisplay,
            complication: complication,
            equipment: equipment,
            equipmentData: equipmentData,     // ← Dados completos do equipamento
            inventoryData: inventoryData,     // ← Dados do inventário
            description: fullDescription      // ← Descrição completa
        };
    }

    // ================ MÉTODOS AUXILIARES PARA EQUIPAMENTO ================

    mapClassToEquipmentId(classId) {
        // Mapeia IDs do character-generator para IDs do equipment-generator
        const classMap = {
            'arcanista': 'arcanista',
            'artífice': 'artifice',
            'atirador': 'atirador',
            'bárbaro': 'bárbaro',
            'bardo': 'bardo',
            'cavaleiro': 'cavaleiro',
            'clérigo': 'clérigo', // Note: no equipment-generator é pattern 'divino'
            'druida': 'druida',
            'guerreiro': 'guerreiro',
            'ladino': 'ladino',
            'lutador': 'lutador',
            'místico': 'místico',
            'nobre': 'nobre',
            'patrulheiro': 'patrulheiro'
        };

        return classMap[classId] || 'aventureiro';
    }

    buildBasicDescription(raceData, subtype, classData, archetype, origin, focusArray, complication, devotionDisplay) {
        let description = raceData.description;
        if (subtype) {
            description += ` ${subtype}`;
        }
        description += `, ${classData.name}`;
        if (archetype) {
            description += ` ${archetype}`;
        }
        description += `, origem ${origin}`;

        // Adiciona devoção se houver
        if (devotionDisplay && devotionDisplay !== 'Sem devoções') {
            description += `, ${devotionDisplay}`;
        }

        // Add focus to description with full names
        if (focusArray.length > 0) {
            const focusNames = focusArray.map(attr => {
                const attrData = this.data.attributes[attr];
                return attrData ? attrData.full : attr;
            });

            if (focusArray.length === 1) {
                description += `, focado no atributo de ${focusNames[0]}`;
            } else {
                description += `, focado nos atributos de ${focusNames[0]} e ${focusNames[1]}`;
            }
        }

        description += `. Tem como complicação ${complication}.`;

        return description;
    }

    buildCompleteDescription(raceData, subtype, classData, archetype, origin, focusArray, complication, devotionDisplay, equipmentResult) {
        // Construir descrição completa com equipamento e inventário
        let description = `Um ${raceData.name}`;

        if (subtype) {
            description += ` ${subtype}`;
        }

        description += `, ${classData.name}`;

        if (archetype) {
            description += ` ${archetype}`;
        }

        description += `, origem ${origin}`;

        // Adiciona devoção se houver
        if (devotionDisplay && devotionDisplay !== 'Sem devoções') {
            description += `, ${devotionDisplay}`;
        } else {
            description += `, sem devoções`;
        }

        // Add focus
        if (focusArray.length > 0) {
            const focusNames = focusArray.map(attr => {
                const attrData = this.data.attributes[attr];
                return attrData ? attrData.full : attr;
            });

            if (focusArray.length === 1) {
                description += `, focado no atributo de ${focusNames[0]}`;
            } else {
                description += `, focado nos atributos de ${focusNames[0]} e ${focusNames[1]}`;
            }
        }

        description += `. Tem como complicação ${complication}. `;

        // Adicionar descrição do equipamento e inventário - REMOVER REPETIÇÃO DA CLASSE
        if (equipmentResult && equipmentResult.description) {
            // Extrair apenas a parte do "usando" e "carrega" da descrição do equipamento
            const equipmentDesc = this.extractEquipmentDescription(
                equipmentResult.description,
                equipmentResult.className
            );

            description += equipmentDesc;
        }

        return description;
    }

    // Método auxiliar para extrair apenas a parte do equipamento da descrição
    extractEquipmentDescription(fullEquipmentDesc, className) {
        if (!fullEquipmentDesc || !className) return '';

        // Remove "Um [Classe] " do início da descrição
        const prefixToRemove = `Um ${className} `;
        let cleanedDesc = fullEquipmentDesc;

        if (cleanedDesc.startsWith(prefixToRemove)) {
            cleanedDesc = cleanedDesc.substring(prefixToRemove.length);
        }

        // Capitaliza a primeira letra se necessário
        if (cleanedDesc.length > 0) {
            const firstChar = cleanedDesc.charAt(0);
            if (firstChar === firstChar.toLowerCase()) {
                cleanedDesc = cleanedDesc.charAt(0).toUpperCase() + cleanedDesc.slice(1);
            }
        }

        return cleanedDesc;
    }

    getSelectedValue(field) {
        if (field === 'devotion') {
            return this.getSelectedDevotion();
        }

        // Handle focus as an array of primary and secondary attributes
        if (field === 'focus') {
            const primaryAttr = this.getSelectedValue('primary-attribute');
            const secondaryAttr = this.getSelectedValue('secondary-attribute');

            // Build focus array
            const focusArray = [];

            if (primaryAttr && primaryAttr !== 'random') {
                focusArray.push(primaryAttr);
            }

            if (secondaryAttr && secondaryAttr !== 'random' && secondaryAttr !== 'none') {
                // VERIFICAÇÃO CRÍTICA: garantir que não seja duplicado
                if (!focusArray.includes(secondaryAttr)) {
                    focusArray.push(secondaryAttr);
                }
            }

            // If no attributes selected and not locked, get random
            if (focusArray.length === 0 && !(this.state.locks['primary-attribute'] || this.state.locks['secondary-attribute'])) {
                return this.getRandomValue(field);
            }

            return focusArray;
        }

        // Handle primary and secondary attribute fields
        if (field === 'primary-attribute' || field === 'secondary-attribute') {
            const select = document.getElementById(`${field}-select`);
            if (!select) {
                return field === 'secondary-attribute' ? 'none' : 'random';
            }

            // If field is locked, use locked value
            if (this.state.locks[field] && this.state.lockedValues[field]) {
                return this.state.lockedValues[field];
            }

            const value = select.value;

            // If random, get random value
            if (value === 'random') {
                return this.getRandomValue(field);
            }

            return value;
        }

        // Handle other fields (race, class, origin, etc.)
        const select = document.getElementById(`${field}-select`);
        if (!select) return null;

        // If field is locked, use locked value
        if (this.state.locks[field] && this.state.lockedValues[field]) {
            // For subtype validation
            if (field === 'subtype') {
                const currentRace = this.getSelectedValue('race');
                const raceData = this.data.races[currentRace];

                if (raceData && raceData.subtypes &&
                    raceData.subtypes.includes(this.state.lockedValues[field])) {
                    return this.state.lockedValues[field];
                } else {
                    // If not valid, return null and unlock it
                    this.state.locks[field] = false;
                    delete this.state.lockedValues[field];
                    if (select) {
                        select.disabled = false;
                        select.classList.remove('locked');
                    }
                    return this.getRandomValue(field);
                }
            }
            // For archetype - always valid since all classes have archetypes
            if (field === 'archetype') {
                return this.state.lockedValues[field];
            }
            return this.state.lockedValues[field];
        }

        const value = select.value;

        // If random, get random value
        if (value === 'random') {
            return this.getRandomValue(field);
        }

        return value;
    }

    getRandomValue(field) {
        switch (field) {
            case 'race':
                return this.utils.getRandomKey(this.data.races);
            case 'subtype':
                const race = this.getSelectedValue('race');
                const raceData = this.data.races[race];
                if (raceData && raceData.hasSubtype && raceData.subtypes && raceData.subtypes.length > 0) {
                    return this.utils.getRandomItem(raceData.subtypes);
                }
                return null;
            case 'class':
                return this.utils.getRandomKey(this.data.classes);
            case 'archetype':
                const charClass = this.getSelectedValue('class');
                const classData = this.data.classes[charClass];
                if (classData && classData.archetypes && classData.archetypes.length > 0) {
                    return this.utils.getRandomItem(classData.archetypes);
                }
                return null;
            case 'origin':
                return this.utils.getRandomItem(this.data.origins);
            case 'focus':
                // Verificar se temos um arquétipo para ponderar
                const archetypeSelect = document.getElementById('archetype-select');
                let archetype = null;

                if (archetypeSelect) {
                    archetype = archetypeSelect.value !== 'random' ? archetypeSelect.value : null;

                    // Se o arquétipo está travado, usar o valor travado
                    if (this.state.locks.archetype && this.state.lockedValues.archetype) {
                        archetype = this.state.lockedValues.archetype;
                    }
                }

                // Se temos um arquétipo específico, usar ponderação
                if (archetype && archetype !== 'random') {
                    return getWeightedRandomAttributes(archetype, 2);
                }

                // Caso contrário, retornar aleatório normal (1 ou 2 atributos DIFERENTES)
                const attributeKeys = Object.keys(this.data.attributes);
                if (attributeKeys.length === 0) return [];

                // Randomly decide if we want 1 or 2 attributes (50% chance each)
                const count = Math.random() > 0.5 ? 1 : 2;

                if (count === 1) {
                    return [this.utils.getRandomItem(attributeKeys)];
                } else {
                    // Garantir que os 2 atributos sejam diferentes
                    const firstAttr = this.utils.getRandomItem(attributeKeys);
                    const remainingAttrs = attributeKeys.filter(attr => attr !== firstAttr);
                    const secondAttr = this.utils.getRandomItem(remainingAttrs);
                    return [firstAttr, secondAttr];
                };
            case 'primary-attribute':
                // Verificar se temos arquétipo para ponderar
                const archSelect = document.getElementById('archetype-select');
                let arch = null;

                if (archSelect) {
                    arch = archSelect.value !== 'random' ? archSelect.value : null;
                    if (this.state.locks.archetype && this.state.lockedValues.archetype) {
                        arch = this.state.lockedValues.archetype;
                    }
                }

                if (arch && arch !== 'random') {
                    const preferred = getPreferredAttributes(arch);
                    if (preferred.length > 0) {
                        // Escolher aleatoriamente entre os preferenciais com ponderação
                        const weightedAttrs = [];
                        preferred.forEach(attr => {
                            // Atributos preferenciais têm peso 3
                            for (let i = 0; i < 3; i++) {
                                weightedAttrs.push(attr);
                            }
                        });

                        if (weightedAttrs.length > 0) {
                            return this.utils.getRandomItem(weightedAttrs);
                        }
                    }
                }

                // Fallback para aleatório normal
                const allAttributes = Object.keys(this.data.attributes);
                return this.utils.getRandomItem(allAttributes);

            case 'secondary-attribute':
                // Para secundário, considerar arquétipo também
                const archSelect2 = document.getElementById('archetype-select');
                let arch2 = null;

                if (archSelect2) {
                    arch2 = archSelect2.value !== 'random' ? archSelect2.value : null;
                    if (this.state.locks.archetype && this.state.lockedValues.archetype) {
                        arch2 = this.state.lockedValues.archetype;
                    }
                }

                // 50% chance de ter um atributo secundário
                if (Math.random() > 0.5) {
                    const primaryAttr = this.getSelectedValue('primary-attribute');

                    if (arch2 && arch2 !== 'random') {
                        const preferred = getPreferredAttributes(arch2);
                        if (preferred.length > 0) {
                            // Filtrar atributos preferenciais diferentes do primário
                            const availablePrefs = preferred.filter(attr => attr !== primaryAttr);

                            if (availablePrefs.length > 0) {
                                // Usar ponderação para os preferenciais disponíveis
                                const weightedAttrs = [];
                                availablePrefs.forEach(attr => {
                                    for (let i = 0; i < 3; i++) {
                                        weightedAttrs.push(attr);
                                    }
                                });

                                // Adicionar outros atributos não preferenciais com peso 1
                                const otherAttrs = Object.keys(this.data.attributes)
                                    .filter(attr =>
                                        attr !== primaryAttr &&
                                        attr !== 'random' &&
                                        !availablePrefs.includes(attr)
                                    );

                                otherAttrs.forEach(attr => {
                                    weightedAttrs.push(attr);
                                });

                                if (weightedAttrs.length > 0) {
                                    return this.utils.getRandomItem(weightedAttrs);
                                }
                            }
                        }
                    }

                    // Fallback: escolher qualquer atributo DIFERENTE do primário
                    const availableAttrs = Object.keys(this.data.attributes).filter(
                        attr => attr !== primaryAttr && attr !== 'random'
                    );
                    return availableAttrs.length > 0 ? this.utils.getRandomItem(availableAttrs) : 'none';
                }
                return 'none';
            case 'complication':
                return this.utils.getRandomItem(this.data.complications);
            default:
                return null;
        }
    }

    handleRaceChange(raceId) {
        const raceData = this.data.races[raceId];
        const subtypeContainer = document.getElementById('subtype-container');
        const subtypeSelect = document.getElementById('subtype-select');

        if (raceData && raceData.hasSubtype && raceData.subtypes && raceData.subtypes.length > 0) {
            // Show subtype selector
            subtypeContainer.style.display = 'block';

            // Populate subtypes
            subtypeSelect.innerHTML = `
            <option value="random">🎲 Aleatório</option>
            ${raceData.subtypes.map(subtype =>
                `<option value="${subtype}">${subtype}</option>`
            ).join('')}
        `;
        } else {
            // Hide subtype selector and reset to default
            subtypeContainer.style.display = 'none';
            subtypeSelect.innerHTML = '<option value="random">🎲 Aleatório</option>';
            subtypeSelect.value = 'random';
        }
    }

    handleClassChange(classId) {
        console.log('Handling class change:', classId);
        const classData = this.data.classes[classId];
        const archetypeSelect = document.getElementById('archetype-select');

        if (archetypeSelect) {
            console.log('Current archetype select value before change:', archetypeSelect.value);

            // Resetar o dropdown de arquétipos
            if (classId === 'random') {
                // Se a classe é aleatória, mostrar apenas "Aleatório" no dropdown de arquétipos
                archetypeSelect.innerHTML = '<option value="random">🎲 Aleatório</option>';
                archetypeSelect.value = 'random';

                // Se o arquétipo estava travado, desbloquear
                if (this.state.locks.archetype) {
                    this.state.locks.archetype = false;
                    delete this.state.lockedValues.archetype;
                    archetypeSelect.disabled = false;
                    archetypeSelect.classList.remove('locked');

                    // Atualizar botão de lock
                    const lockBtn = document.querySelector('[data-field="archetype"]');
                    if (lockBtn) {
                        lockBtn.textContent = '🔓';
                        lockBtn.classList.remove('locked');
                    }
                }
            } else if (classData && classData.archetypes) {
                console.log('Populating archetypes for:', classData.name, classData.archetypes);

                // Salvar o valor atual para tentar manter se possível
                const currentValue = archetypeSelect.value;

                // Preencher com os arquétipos da classe
                archetypeSelect.innerHTML = `
                <option value="random">🎲 Aleatório</option>
                ${classData.archetypes.map(archetype =>
                    `<option value="${archetype}">${archetype}</option>`
                ).join('')}
            `;

                // Tentar manter o valor anterior se ainda for válido
                if (currentValue && currentValue !== 'random' &&
                    classData.archetypes.includes(currentValue)) {
                    archetypeSelect.value = currentValue;
                } else {
                    archetypeSelect.value = 'random';
                }

                // Verificar se temos um arquétipo travado para esta classe
                if (this.state.locks.archetype && this.state.lockedValues.archetype) {
                    const lockedArchetype = this.state.lockedValues.archetype;

                    // Verificar se o arquétipo travado existe nos novos arquétipos da classe
                    if (classData.archetypes.includes(lockedArchetype)) {
                        archetypeSelect.value = lockedArchetype;
                        archetypeSelect.disabled = true;
                        archetypeSelect.classList.add('locked');

                        // Atualizar botão de lock
                        const lockBtn = document.querySelector('[data-field="archetype"]');
                        if (lockBtn) {
                            lockBtn.textContent = '🔒';
                            lockBtn.classList.add('locked');
                        }
                    } else {
                        // Arquétipo não válido para esta classe, desbloquear
                        this.state.locks.archetype = false;
                        delete this.state.lockedValues.archetype;
                        archetypeSelect.disabled = false;
                        archetypeSelect.classList.remove('locked');

                        // Atualizar botão de lock
                        const lockBtn = document.querySelector('[data-field="archetype"]');
                        if (lockBtn) {
                            lockBtn.textContent = '🔓';
                            lockBtn.classList.remove('locked');
                        }
                    }
                }
            } else {
                // Se não houver dados da classe, resetar para aleatório
                archetypeSelect.innerHTML = '<option value="random">🎲 Aleatório</option>';
                archetypeSelect.value = 'random';
            }

            console.log('Archetype select value after change:', archetypeSelect.value);
        } else {
            console.warn('Archetype select not found');
        }

        this.updateDevotionSelect();
        this.updateAttributeMarkings();
    }

    handlePrimaryAttributeChange(value) {
        const secondarySelect = document.getElementById('secondary-attribute-select');
        if (!secondarySelect) return;

        // Disable the selected primary attribute in secondary dropdown
        Array.from(secondarySelect.options).forEach(option => {
            if (option.value === value && value !== 'random' && value !== 'none') {
                option.disabled = true;
                option.style.color = '#999';
            } else if (option.value !== 'random' && option.value !== 'none') {
                option.disabled = false;
                option.style.color = '';
            }
        });

        // If secondary was the same as primary, reset it to "none"
        if (secondarySelect.value === value && value !== 'random' && value !== 'none') {
            secondarySelect.value = 'none';
        }

        // Update duplicate class for visual feedback
        if (value === secondarySelect.value && value !== 'random' && value !== 'none') {
            secondarySelect.classList.add('duplicate');
        } else {
            secondarySelect.classList.remove('duplicate');
        }
    }

    handleSecondaryAttributeChange(value) {
        const primarySelect = document.getElementById('primary-attribute-select');
        if (!primarySelect) return;

        // Disable the selected secondary attribute in primary dropdown
        Array.from(primarySelect.options).forEach(option => {
            if (option.value === value && value !== 'random' && value !== 'none') {
                option.disabled = true;
                option.style.color = '#999';
            } else if (option.value !== 'random') {
                option.disabled = false;
                option.style.color = '';
            }
        });

        // If primary was the same as secondary, reset it to "random"
        if (primarySelect.value === value && value !== 'random' && value !== 'none') {
            primarySelect.value = 'random';
        }

        // Update duplicate class for visual feedback
        if (value === primarySelect.value && value !== 'random' && value !== 'none') {
            primarySelect.classList.add('duplicate');
        } else {
            primarySelect.classList.remove('duplicate');
        }
    }

    setupAttributeDependencies() {
        // Initialize attribute dropdowns
        const primarySelect = document.getElementById('primary-attribute-select');
        const secondarySelect = document.getElementById('secondary-attribute-select');

        if (primarySelect && secondarySelect) {
            // Set up initial state
            this.updateAttributeDependencies();

            // Add event listeners for changes
            primarySelect.addEventListener('change', () => {
                this.updateAttributeDependencies();
            });

            secondarySelect.addEventListener('change', () => {
                this.updateAttributeDependencies();
            });
        }
    }

    updateAttributeDependencies() {
        const primarySelect = document.getElementById('primary-attribute-select');
        const secondarySelect = document.getElementById('secondary-attribute-select');

        if (!primarySelect || !secondarySelect) return;

        const primaryValue = primarySelect.value;
        const secondaryValue = secondarySelect.value;

        // Enable all options first
        Array.from(primarySelect.options).forEach(option => {
            option.disabled = false;
            option.style.color = '';
        });

        Array.from(secondarySelect.options).forEach(option => {
            option.disabled = false;
            option.style.color = '';
        });

        // Disable "none" and "random" from being disabled
        const specialValues = ['random', 'none'];

        // Disable primary value in secondary dropdown (if it's not a special value)
        if (!specialValues.includes(primaryValue)) {
            Array.from(secondarySelect.options).forEach(option => {
                if (option.value === primaryValue) {
                    option.disabled = true;
                    option.style.color = '#999';
                }
            });
        }

        // Disable secondary value in primary dropdown (if it's not a special value)
        if (!specialValues.includes(secondaryValue)) {
            Array.from(primarySelect.options).forEach(option => {
                if (option.value === secondaryValue) {
                    option.disabled = true;
                    option.style.color = '#999';
                }
            });
        }

        // Add duplicate warning class if they're the same (non-special values)
        if (primaryValue === secondaryValue && !specialValues.includes(primaryValue)) {
            primarySelect.classList.add('duplicate');
            secondarySelect.classList.add('duplicate');
        } else {
            primarySelect.classList.remove('duplicate');
            secondarySelect.classList.remove('duplicate');
        }
    }

    toggleLock(field) {
        if (field === 'primary-attribute' || field === 'secondary-attribute') {
            const select = document.getElementById(`${field}-select`);
            if (!select) return;

            if (this.state.locks[field]) {
                // Unlock
                this.state.locks[field] = false;
                delete this.state.lockedValues[field];
                select.disabled = false;
                select.classList.remove('locked');

                // Update lock button text
                const lockBtn = document.querySelector(`.attribute-lock-btn[data-field="${field}"]`);
                if (lockBtn) {
                    lockBtn.textContent = '🔓';
                    lockBtn.classList.remove('locked');
                }
            } else {
                // Lock
                this.state.locks[field] = true;
                this.state.lockedValues[field] = select.value;
                select.disabled = true;
                select.classList.add('locked');

                // Update lock button text
                const lockBtn = document.querySelector(`.attribute-lock-btn[data-field="${field}"]`);
                if (lockBtn) {
                    lockBtn.textContent = '🔒';
                    lockBtn.classList.add('locked');
                }
            }

            // Update dependencies even when locked
            this.updateAttributeDependencies();
        } else if (field === 'focus') {
            // Handle focus locking (locks both primary and secondary)
            const primaryLocked = this.state.locks['primary-attribute'];
            const secondaryLocked = this.state.locks['secondary-attribute'];

            if (primaryLocked && secondaryLocked) {
                // Unlock both
                this.toggleLock('primary-attribute');
                this.toggleLock('secondary-attribute');
            } else {
                // Lock both
                if (!primaryLocked) this.toggleLock('primary-attribute');
                if (!secondaryLocked) this.toggleLock('secondary-attribute');
            }
        } else if (field === 'devotion') {
            const select = document.getElementById('devotion-select');
            if (!select) return;

            if (this.state.locks[field]) {
                // Unlock
                this.state.locks[field] = false;
                delete this.state.lockedValues[field];
                select.disabled = false;
                select.classList.remove('locked');

                // Update lock button
                const lockBtn = document.querySelector(`.lock-btn[data-field="${field}"]`);
                if (lockBtn) {
                    lockBtn.textContent = '🔓';
                    lockBtn.classList.remove('locked');
                }
            } else {
                // Lock
                this.state.locks[field] = true;
                this.state.lockedValues[field] = select.value;
                select.disabled = true;
                select.classList.add('locked');

                // Update lock button
                const lockBtn = document.querySelector(`.lock-btn[data-field="${field}"]`);
                if (lockBtn) {
                    lockBtn.textContent = '🔒';
                    lockBtn.classList.add('locked');
                }
            }
        } else {
            // Original lock logic for other fields
            const select = document.getElementById(`${field}-select`);
            if (!select) return;

            if (this.state.locks[field]) {
                // Unlock
                this.state.locks[field] = false;
                delete this.state.lockedValues[field];
                select.disabled = false;
                select.classList.remove('locked');

                // Update lock button
                const lockBtn = document.querySelector(`.lock-btn[data-field="${field}"]`);
                if (lockBtn) {
                    lockBtn.textContent = '🔓';
                    lockBtn.classList.remove('locked');
                }
            } else {
                // Lock
                this.state.locks[field] = true;
                this.state.lockedValues[field] = select.value;
                select.disabled = true;
                select.classList.add('locked');

                // Update lock button
                const lockBtn = document.querySelector(`.lock-btn[data-field="${field}"]`);
                if (lockBtn) {
                    lockBtn.textContent = '🔒';
                    lockBtn.classList.add('locked');
                }
            }
        }

        this.saveState();
    }

    saveCurrent() {
        if (!this.state.currentCharacter) {
            this.ui.showMessage('Nenhum personagem para salvar!', 'warning');
            return;
        }

        this.state.history.unshift({
            ...this.state.currentCharacter,
            savedAt: new Date().toISOString()
        });

        // Keep only last 20 characters
        if (this.state.history.length > 20) {
            this.state.history.pop();
        }

        this.saveState();
        this.updateHistoryDisplay();

        this.ui.showMessage('Personagem salvo no histórico!', 'success');
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('generator-history-list');
        if (!historyList) return;

        if (this.state.history.length === 0) {
            historyList.innerHTML = '<p class="empty-history">Nenhum personagem salvo ainda.</p>';
            return;
        }

        historyList.innerHTML = this.state.history.map((char, index) => `
            <div class="history-card">
                <div class="history-card-header">
                    <strong>${char.race.name}${char.race.subtype ? ` ${char.race.subtype}` : ''}</strong>
                    <span class="history-class">${char.class.name}</span>
                </div>
                <div class="history-card-body">
                    <p><strong>Origem:</strong> ${char.origin}</p>
                    <p><strong>Foco em Atributo(s):</strong> ${char.focus}</p>
                    <p><strong>Complicação:</strong> ${char.complication}</p>
                </div>
                <div class="history-card-footer">
                    <button onclick="window.myraGenerator.loadFromHistory(${index})" class="load-history-btn">Carregar</button>
                    <small>${new Date(char.timestamp).toLocaleDateString()}</small>
                </div>
            </div>
        `).join('');
    }

    loadFromHistory(index) {
        const character = this.state.history[index];
        if (!character) return;

        // Atualizar o estado atual
        this.state.currentCharacter = character;

        // CRÍTICO: Expor o personagem globalmente para o sistema de exportação
        window.unifiedGenerator = window.unifiedGenerator || {};
        window.unifiedGenerator.currentCharacter = character;

        // Exibir o personagem
        this.ui.displayCharacter(character);

        // IMPORTANTE: Reconfigurar o menu de exportação após renderizar
        setTimeout(() => {
            if (window.setupExportMenu) {
                window.setupExportMenu();
            }
        }, 100);

        // Atualizar valores do formulário
        const raceSelect = document.getElementById('race-select');
        const classSelect = document.getElementById('class-select');
        const originSelect = document.getElementById('origin-select');
        const complicationSelect = document.getElementById('complication-select');

        if (raceSelect) raceSelect.value = character.race.id;
        if (classSelect) classSelect.value = character.class.id;
        if (originSelect) originSelect.value = character.origin;
        if (complicationSelect) complicationSelect.value = character.complication;

        // Handle race subtypes
        if (character.race.id) {
            this.handleRaceChange(character.race.id);
            if (character.race.subtype) {
                const subtypeSelect = document.getElementById('subtype-select');
                if (subtypeSelect) {
                    subtypeSelect.value = character.race.subtype;
                }
            }
        }

        // Handle class archetype
        if (character.class.id) {
            this.handleClassChange(character.class.id);
            if (character.class.archetype) {
                const archetypeSelect = document.getElementById('archetype-select');
                if (archetypeSelect) {
                    archetypeSelect.value = character.class.archetype;
                }
            }
        }

        // Handle focus attributes
        if (Array.isArray(character.focus) && character.focus.length > 0) {
            const primarySelect = document.getElementById('primary-attribute-select');
            const secondarySelect = document.getElementById('secondary-attribute-select');

            if (primarySelect && character.focus[0]) {
                primarySelect.value = character.focus[0];
            }

            if (secondarySelect) {
                if (character.focus[1]) {
                    secondarySelect.value = character.focus[1];
                } else {
                    secondarySelect.value = 'none';
                }
            }
        }

        // Handle devotion
        if (character.devotion) {
            const devotionSelect = document.getElementById('devotion-select');
            if (devotionSelect) {
                devotionSelect.value = character.devotion.id || 'none';
            }
        }

        this.ui.showMessage('Personagem carregado!', 'success');
    }

    saveState() {
        this.storage.saveState({
            history: this.state.history,
            locks: this.state.locks,
            lockedValues: this.state.lockedValues
        });
    }

    clearAll() {
        if (confirm('Tem certeza que deseja limpar todos os dados? Isso removerá o histórico e os bloqueios.')) {
            this.state.history = [];
            this.state.locks = {
                race: false,
                class: false,
                origin: false,
                focus: false,
                complication: false,
                subtype: false,
                archetype: false,
                'primary-attribute': false,
                'secondary-attribute': false
            };
            this.state.lockedValues = {};

            this.storage.clearAll();
            this.updateHistoryDisplay();

            this.ui.showMessage('Todos os dados foram limpos!', 'success');
        }
    }
}

console.log('✅ CharacterGenerator loaded');

// ================ Auto-initialization ================
console.log('🏁 Bundle loaded, waiting for DOM...');

document.addEventListener('DOMContentLoaded', function () {
    console.log('📄 DOM ready, initializing generator...');

    const container = document.getElementById('character-generator');
    if (container) {
        try {
            const generator = new CharacterGenerator();
            window.myraGenerator = generator;
            generator.init();
            console.log('🎉 Generator ready!');
        } catch (error) {
            console.error('❌ Error initializing generator:', error);
            container.innerHTML = `
                <div class="generator-error">
                    <h3>Erro no Gerador</h3>
                    <p>Ocorreu um erro ao inicializar: ${error.message}</p>
                    <p>Por favor, recarregue a página.</p>
                </div>
            `;
        }
    } else {
        console.log('ℹ️ No generator container on this page');
    }
});