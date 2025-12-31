/**
 * Character Data for Myra T20 Generator
 * Based on Perchance structure and Wiki organization
 */

const CharacterData = {
    version: '4.0',
    lastUpdated: '2024',
    author: 'Jonas "Saint Lemon" Lima',
    
    // Races (as per your structure)
    races: {
        'anão': {
            id: 'anão',
            name: 'Anão',
            description: 'Um Anão',
            hasSubtype: false,
            subtypes: [],
            source: 'ancestralidades/anao.md'
        },
        'animorfo': {
            id: 'animorfo',
            name: 'Animorfo',
            description: 'Um Animorfo',
            hasSubtype: true,
            subtypes: [
                'Anatino (Moreau do Pato)',
                'Anuro',
                'Cerato (Moreau do Rinoceronte)',
                'Elefantino (Loxodonte)',
                'Felinato (Moreau do Gato)',
                'Gnoll / Alarim',
                'Leporim (Moreau do Coelho)',
                'Lupino (Moreau do Lobo)',
                'Kaiman (Moreau do Crocodilo)',
                'Kappa',
                'Minotauro',
                'Naga',
                'Panterino (Moreau do Leão)',
                'Rapinante',
                'Sauriano',
                'Silurim / Adaro',
                'Topolino (Moreau do Camundongo)',
                'Ursino (Moreau do Urso)',
                'Vanara (Moreau do Macaco)',
                'Vulpino (Moreau da Raposa)'
            ],
            source: 'ancestralidades/animorfos.md'
        },
        'elfo': {
            id: 'elfo',
            name: 'Elfo',
            description: 'Um Elfo',
            hasSubtype: true,
            subtypes: [
                'da Lua',
                'das Estrelas',
                'do Eclipse',
                'do Mar',
                'do Sol'
            ],
            source: 'ancestralidades/elfos/tabela-de-elfos.md'
        },
        'humano': {
            id: 'humano',
            name: 'Humano',
            description: 'Um Humano',
            hasSubtype: false,
            subtypes: [],
            source: 'ancestralidades/humano.md'
        },
        'kobold': {
            id: 'kobold',
            name: 'Kobold',
            description: 'Um Kobold',
            hasSubtype: false,
            subtypes: [],
            source: 'ancestralidades/kobold.md'
        },
        'meio-elfo': {
            id: 'meio-elfo',
            name: 'Meio-Elfo',
            description: 'Um Meio-Elfo',
            hasSubtype: false,
            subtypes: [],
            source: 'ancestralidades/hibridos/meio-elfo.md'
        }
    },
    
    // Classes (simplified for initial version)
    classes: {
        'arcanista': {
            id: 'arcanista',
            name: 'Arcanista',
            equipment: ['grimório', 'varinha mágica', 'componentes arcanos', 'tomo antigo'],
            archetypes: ['bruxo', 'feiticeiro', 'mago'],
            source: 'classes/arcanista.md'
        },
        'bárbaro': {
            id: 'bárbaro',
            name: 'Bárbaro',
            equipment: ['machado de batalha', 'armadura de peles', 'tatuagens tribais'],
            archetypes: ['berserker', 'totêmico', 'tempestuoso'],
            source: 'classes/barbaro.md'
        },
        'bardo': {
            id: 'bardo',
            name: 'Bardo',
            equipment: ['instrumento musical', 'adaga cerimonial', 'traje colorido'],
            archetypes: ['menestrel', 'bufão', 'trovador'],
            source: 'classes/bardo.md'
        },
        'guerreiro': {
            id: 'guerreiro',
            name: 'Guerreiro',
            equipment: ['espada longa', 'escudo', 'armadura de placas'],
            archetypes: ['duelista', 'mestre de batalha', 'encouraçado'],
            source: 'classes/guerreiro.md'
        },
        'ladino': {
            id: 'ladino',
            name: 'Ladino',
            equipment: ['adagas', 'kit de ladrão', 'capuz', 'cordas'],
            archetypes: ['assassino', 'ladrão', 'espião'],
            source: 'classes/ladino.md'
        }
    },
    
    // Origins (separate from races as per your structure)
    origins: [
        { id: 'acólito', name: 'acólito' },
        { id: 'amigo-dos-animais', name: 'amigo dos animais' },
        { id: 'amnésico', name: 'amnésico' },
        { id: 'aristocrata', name: 'aristocrata' },
        { id: 'artesão', name: 'artesão' },
        { id: 'artista', name: 'artista' },
        { id: 'assistente-de-laboratório', name: 'assistente de laboratório' },
        { id: 'batedor', name: 'batedor' },
        { id: 'capanga', name: 'capanga' },
        { id: 'charlatão', name: 'charlatão' },
        { id: 'circense', name: 'circense' },
        { id: 'criminoso', name: 'criminoso' },
        { id: 'curandeiro', name: 'curandeiro' },
        { id: 'eremita', name: 'eremita' },
        { id: 'escravo', name: 'escravo' },
        { id: 'estudioso', name: 'estudioso' },
        { id: 'fazendeiro', name: 'fazendeiro' },
        { id: 'forasteiro', name: 'forasteiro' },
        { id: 'gladiador', name: 'gladiador' },
        { id: 'guarda', name: 'guarda' },
        { id: 'herdeiro', name: 'herdeiro' },
        { id: 'herói-camponês', name: 'herói camponês' },
        { id: 'marujo', name: 'marujo' },
        { id: 'mateiro', name: 'mateiro' },
        { id: 'membro-de-guilda', name: 'membro de guilda' },
        { id: 'mercador', name: 'mercador' },
        { id: 'minerador', name: 'minerador' },
        { id: 'nômade', name: 'nômade' },
        { id: 'pivete', name: 'pivete' },
        { id: 'refugiado', name: 'refugiado' },
        { id: 'seguidor', name: 'seguidor' },
        { id: 'selvagem', name: 'selvagem' },
        { id: 'soldado', name: 'soldado' },
        { id: 'taverneiro', name: 'taverneiro' },
        { id: 'trabalhador', name: 'trabalhador' }
    ],
    
    // Attributes
    attributes: ['força', 'destreza', 'constituição', 'inteligência', 'sabedoria', 'carisma'],
    
    // Complications
    complications: [
        'ter um alter-ego',
        'estar apaixonado',
        'ser assombrado',
        'ser azarado',
        'ser cabeça quente',
        'ser chato',
        'ser cleptomaníaco',
        'ser covarde',
        'ser distraído',
        'ter dupla personalidade',
        'estar endividado',
        'ter uma fobia',
        'ser hedonista',
        'ser hiperfocado',
        'ser honesto demais',
        'ser impulsivo',
        'ser inculto',
        'ser mentiroso',
        'ser paranoico',
        'ter um rival'
    ],
    
    /**
     * Get race by ID
     */
    getRace(id) {
        return this.races[id];
    },
    
    /**
     * Get class by ID
     */
    getClass(id) {
        return this.classes[id];
    },
    
    /**
     * Get origin by ID
     */
    getOrigin(id) {
        return this.origins.find(o => o.id === id);
    },
    
    /**
     * Get all races for dropdown
     */
    getRacesForDropdown() {
        return Object.values(this.races).map(race => ({
            value: race.id,
            label: race.name,
            hasSubtype: race.hasSubtype
        }));
    },
    
    /**
     * Get all classes for dropdown
     */
    getClassesForDropdown() {
        return Object.values(this.classes).map(cls => ({
            value: cls.id,
            label: cls.name
        }));
    },
    
    /**
     * Get all origins for dropdown
     */
    getOriginsForDropdown() {
        return this.origins.map(origin => ({
            value: origin.id,
            label: origin.name
        }));
    }
};