// ================ EQUIPMENT GENERATOR BUNDLE ================
/**
 * Myra T20 Equipment Generator - Complete Bundle
 * All equipment scripts combined to avoid loading order issues
 * @version 1.0
 */

console.log('🎒 Loading EquipmentGenerator Bundle...');

// ================ EQUIPMENT DATA ================
const EquipmentData = {
    version: '1.0',
    lastUpdated: '2024-01-12',
    
    equipmentTypes: {
        'weapon': 'Arma',
        'armor': 'Armadura',
        'shield': 'Escudo',
        'ranged': 'Arma à Distância',
        'exotic': 'Arma Exótica',
        'firearm': 'Arma de Fogo',
        'magic': 'Equipamento Mágico',
        'tool': 'Ferramenta/Kit',
        'clothing': 'Traje/Roupa',
        'accessory': 'Acessório',
        'consumable': 'Consumível',
        'instrument': 'Instrumento Musical',
        'container': 'Bolsa/Contêiner'
    },
    
    classEquipmentPreferences: {
        'arcanista': {
            name: 'Arcanista',
            primary: ['magic', 'tool'],
            secondary: ['weapon', 'clothing'],
            weaponType: 'any'
        },
        'bárbaro': {
            name: 'Bárbaro',
            primary: ['weapon', 'armor'],
            secondary: ['shield', 'exotic'],
            weaponType: 'twoHanded'
        },
        'bardo': {
            name: 'Bardo',
            primary: ['instrument', 'clothing'],
            secondary: ['weapon', 'accessory'],
            weaponType: 'light'
        },
        'cavaleiro': {
            name: 'Cavaleiro',
            primary: ['weapon', 'armor', 'shield'],
            secondary: ['ranged'],
            weaponType: 'any'
        },
        'clérigo': {
            name: 'Clérigo',
            primary: ['magic', 'armor', 'shield'],
            secondary: ['weapon'],
            weaponType: 'oneHanded'
        },
        'druida': {
            name: 'Druida',
            primary: ['magic', 'tool'],
            secondary: ['weapon', 'armor'],
            weaponType: 'simple'
        },
        'guerreiro': {
            name: 'Guerreiro',
            primary: ['weapon', 'armor'],
            secondary: ['shield', 'ranged'],
            weaponType: 'any'
        },
        'ladino': {
            name: 'Ladino',
            primary: ['weapon', 'tool'],
            secondary: ['ranged', 'accessory'],
            weaponType: 'light'
        },
        'lutador': {
            name: 'Lutador',
            primary: ['weapon', 'armor'],
            secondary: ['tool', 'accessory'],
            weaponType: 'unarmed'
        },
        'místico': {
            name: 'Místico',
            primary: ['magic', 'armor'],
            secondary: ['weapon', 'accessory'],
            weaponType: 'any'
        },
        'nobre': {
            name: 'Nobre',
            primary: ['clothing', 'accessory'],
            secondary: ['weapon', 'armor'],
            weaponType: 'oneHanded'
        },
        'patrulheiro': {
            name: 'Patrulheiro',
            primary: ['ranged', 'armor'],
            secondary: ['weapon', 'tool'],
            weaponType: 'ranged'
        }
    },
    
    weapons: {
        'simple': [
            'Adaga', 'Adaga Oposta', 'Azagaia', 'Cimitarra', 'Cinquedea', 'Clava',
            'Espada Curta', 'Espada Canora', 'Espadim', 'Florete', 'Foice',
            'Gládio', 'Katar', 'Khanjar', 'Kopesh', 'Lança', 'Maça',
            'Maça-Estrela', 'Maça de Guerra', 'Machado de Batalha', 'Machado de Lenha',
            'Mangual', 'Manopla', 'Neko-te', 'Picareta', 'Porrete', 'Punhal',
            'Rapieira', 'Sabre Élfico', 'Shuriken', 'Wakizashi', 'Soqueira'
        ],
        
        'martial': [
            'Espada Longa', 'Espada Bastarda', 'Machado de Guerra', 'Maça de Guerra',
            'Martelo de Guerra', 'Machado Anão', 'Machado Táurico', 'Rapieira',
            'Sabre Élfico', 'Katana', 'Wakizashi', 'Kopesh'
        ],
        
        'twoHanded': [
            'Alabarda', 'Arco de Guerra', 'Arco Longo', 'Bacamarte',
            'Besta Pesada', 'Bordão', 'Espada Bastarda', 'Espada Longa',
            'Gadanho', 'Katana', 'Lança de Justa', 'Lança Montada',
            'Maça de Guerra', 'Machado de Guerra', 'Machado de Haste',
            'Machado Táurico', 'Malho', 'Marrão', 'Martelo de Guerra',
            'Martelo Longo', 'Martelo Meteoro', 'Montante', 'Pique',
            'Tacape', 'Tetsubo'
        ],
        
        'ranged': [
            'Arco Curto', 'Arco de Guerra', 'Arco Longo', 'Arpão', 'Azagaia',
            'Besta Leve', 'Besta Pesada', 'Besta de Repetição', 'Boleadeira',
            'Bumerangue', 'Chakram', 'Estilingue', 'Machadinha', 'Shuriken',
            'Zarabatana', 'Dardo e Corda'
        ],
        
        'exotic': [
            'Açoite', 'Arpão', 'Corrente de Espinhos', 'Dardo e Corda',
            'Espada Bastarda', 'Espada de Execução', 'Katana',
            'Lança de Falange', 'Maça de Guerra', 'Machado Anão',
            'Machado de Haste', 'Machado Táurico', 'Marrão',
            'Martelo Meteoro', 'Rapieira', 'Rede', 'Sabre Élfico', 'Wakizashi'
        ],
        
        'firearm': [
            'Arcabuz', 'Bacamarte', 'Canhão Portátil', 'Garrucha',
            'Lança-Chamas', 'Mosquete', 'Pistola', 'Pistola-Punhal',
            'Pistola-Tambor', 'Traque'
        ],
        
        'melee': [
            'Adaga', 'Alabarda', 'Alfange', 'Açoite', 'Bordão', 'Cassetete',
            'Chicote', 'Cimitarra', 'Cinquedea', 'Clava', 'Corrente de Espinhos',
            'Espada Bastarda', 'Espada Canora', 'Espada Curta', 'Espada de Execução',
            'Espada Longa', 'Espadim', 'Florete', 'Foice', 'Gadanho', 'Gancho',
            'Gládio', 'Katana', 'Khopesh', 'Lança', 'Lança de Falange',
            'Lança de Justa', 'Lança Montada', 'Maça', 'Maça-Estrela', 'Maça de Guerra',
            'Machado Anão', 'Machado de Batalha', 'Machado de Guerra', 'Machado de Haste',
            'Machado de Lenha', 'Machado Táurico', 'Malho', 'Mangual', 'Manopla',
            'Marrão', 'Marreta', 'Martelo de Guerra', 'Martelo Longo', 'Martelo Meteoro',
            'Montante', 'Neko-te', 'Picareta', 'Pique', 'Porrete', 'Punhal',
            'Punho de Macaco', 'Rapieira', 'Sabre Élfico', 'Tacape', 'Tetsubo', 'Wakizashi'
        ]
    },
    
    armors: {
        'light': [
            'Armadura de Couro', 'Gibão de Peles', 'Traje Acolchoado',
            'Armadura de Madeira', 'Vestimenta de Couro Batido',
            'Couro Reforçado', 'Gibão de Anéis', 'Armadura de Escamas Pequenas'
        ],
        'medium': [
            'Cota de Malha', 'Brunea', 'Lóriga de Escamas',
            'Cota de Anéis', 'Armadura de Placas Leves',
            'Armadura de Escamas', 'Cota de Talhas', 'Armadura de Bandas'
        ],
        'heavy': [
            'Armadura de Placas', 'Placas de Aço', 'Armadura de Placas de Mithril',
            'Armadura Completa', 'Cota de Talhas Pesada',
            'Armadura de Placas Reforçada', 'Armadura de Batalha Completa'
        ]
    },
    
    shields: [
        'Broquel', 'Escudo de Couro', 'Escudo Leve', 'Escudo Pesado',
        'Escudo Torre', 'Escudo Prancha'
    ],
    
    magicEquipment: [
        'Amuleto', 'Cajado Mágico', 'Componentes Mágicos', 'Cristal',
        'Grimório', 'Orbe', 'Pingente Mágico', 'Relicário', 'Tomo',
        'Totem', 'Varinha Mágica'
    ],
    
    instruments: [
        'Alaúde', 'Asalato', 'Banjo', 'Berimbau', 'Bongô', 'Caixa', 'Cajón',
        'Cavaquinho', 'Castanholas', 'Cigar Box Guitar', 'Clarinete', 'Contrabaixo',
        'Corneta', 'Cuíca', 'Diapasão', 'Escaleta', 'Flauta', 'Gaita',
        'Gaita de Fole', 'Gizos', 'Harpa', 'Harpa de Boca', 'Hurdy Gurdy',
        'Kazoo', 'Lira', 'Maracas', 'Matraca', 'Oboé', 'Pandeiro', 'Sanfona',
        'Tambor', 'Tamborim', 'Triângulo', 'Trombeta', 'Trompa', 'Trompete',
        'Viola', 'Violino', 'Violoncelo', 'Washboard', 'Xilófone', 'Zabumba'
    ],
    
    tools: {
        'thief': 'Kit de Ladrão',
        'medic': 'Kit de Medicamentos',
        'disguise': 'Kit de Disfarce',
        'fishing': 'Equipamento de Pesca',
        'smith': 'Kit de Ferreiro',
        'alchemist': 'Kit de Alquimia',
        'artisan': 'Kit de Artesanato',
        'carpenter': 'Kit de Carpinteiro',
        'cook': 'Kit de Culinária',
        'jeweler': 'Kit de Joalheria',
        'cartographer': 'Kit de Cartografia',
        'brewer': 'Kit de Cervejeiro',
        'poisoner': 'Kit de Venenos',
        'herbalist': 'Kit de Herbalismo',
        'engraver': 'Kit de Gravura',
        'painter': 'Kit de Pintura',
        'scribe': 'Kit de Escriba',
        'tinker': 'Kit de Engenhoqueiro'
    },
    
    clothing: [
        'Roupas Camufladas', 'Roupas da Corte', 'Avental de Cozinheiro',
        'Kit de Fantasias', 'Traje Furtivo', 'Roupas de Marinheiro', 'Roupas de Plebeu', 
        'Roupas de Viajante', 'Túnicas de Sacerdote', 'Uniforme Militar', 
        'Traje de Aventureiro', 'Traje Cerimonial', 'Roupas de Mago',
        'Traje de Estudioso'
    ],
    
    accessories: [
        'Anel de Selo', 'Brincos', 'Colar', 'Broche', 'Cinto de Utensílios',
        'Capa', 'Capuz', 'Chapéu', 'Luvas', 'Óculos', 'Monóculo',
        'Mochila', 'Bolsa de Componentes', 'Bolsa de Moedas', 'Bracelete',
        'Tiara', 'Máscara', 'Cinto', 'Carteira', 'Estojo', 'Coldre',
        'Bandana', 'Lenço', 'Cachecol', 'Cinto de Ferramentas', 'Bandoleira'
    ],
    
    consumables: [
        'Poção de Cura Menor', 'Poção de Cura', 'Poção de Cura Maior',
        'Poção de Mana', 'Poção de Força', 'Poção de Invisibilidade',
        'Óleo de Arma', 'Veneno', 'Antídoto', 'Fórmula Alquímica',
        'Incenso Sagrado', 'Pergaminho', 'Vela Bendita', 'Runa de Proteção',
        'Pílula de Cura', 'Elixir de Vigor', 'Óleo Flamejante',
        'Veneno Paralisante', 'Poção de Resistência', 'Essência de Cura'
    ],
    
    containers: [
        'Algibeira', 'Baú', 'Bolsa', 'Bornal', 'Caixa', 'Cesta', 
        'Cofre', 'Maleta', 'Mochila', 'Saco', 'Odre', 
        'Saco de Dormir', 'Cantil', 'Bolsa de Componentes', 'Bolsa de Munição'
    ],
    
    materials: [
        'Aço', 'Bronze', 'Cobre', 'Couro', 'Ébano', 'Ferro',
        'Mithril', 'Ouro', 'Platina', 'Prata', 'Madeira', 'Osso',
        'Pele', 'Seda', 'Lã', 'Algodão', 'Linho', 'Veludo',
        'Adamante', 'Cristal', 'Jade', 'Marfim', 'Obsidiana'
    ],
    
    conditions: [
        'Novo', 'Usado', 'Bem Conservado', 'Desgastado', 'Antigo',
        'Rústico', 'Elegante', 'Ornamentado', 'Simples', 'Luxuoso',
        'Comum', 'Sujo', 'Limpo', 'Polido', 'Oxidado', 'Cuidado',
        'Negligenciado', 'Valioso', 'Barato', 'Raro'
    ],
    
    qualities: [
        'Comum', 'Incomum', 'Raro', 'Épico', 'Lendário',
        'Mágico', 'Abençoado', 'Amaldiçoado', 'Encantado',
        'Elemental', 'Sagrado', 'Profano', 'Arcana', 'Divina',
        'Demoníaca', 'Celestial', 'Infernal', 'Antiga', 'Moderno',
        'Artesanal', 'Industrial'
    ],
    
    adjectives: [
        'Afiado', 'Resistente', 'Leve', 'Pesado', 'Ágil', 'Lento',
        'Brilhante', 'Fosco', 'Colorido', 'Monocromático', 'Decorado',
        'Simples', 'Complexo', 'Preciso', 'Impreciso', 'Confortável',
        'Desconfortável', 'Flexível', 'Rígido', 'Duravel', 'Fragil'
    ],
    
    colors: [
        'Vermelho', 'Azul', 'Verde', 'Amarelo', 'Preto', 'Branco',
        'Prata', 'Dourado', 'Bronze', 'Cobre', 'Púrpura', 'Laranja',
        'Rosa', 'Marrom', 'Cinza', 'Turquesa', 'Índigo', 'Violeta',
        'Âmbar', 'Esmeralda', 'Rubi', 'Safira', 'Topázio', 'Opala'
    ]
};

// ================ EQUIPMENT GENERATOR CLASS ================
class EquipmentGenerator {
    constructor(data) {
        this.data = data;
        this.setupWeaponCategories();
        this.setupClassEquipmentPatterns();
    }

    setupWeaponCategories() {
        this.weaponCategories = {
            'armas': this.getAllWeapons(),
            'armas_leve': this.data.weapons.simple,
            'armas_exoticas': this.data.weapons.exotic,
            'armas_distancia': this.data.weapons.ranged,
            'armas_fogo': this.data.weapons.firearm,
            'escudos': this.data.shields,
            'magiaequip': this.data.magicEquipment,
            'instrumentos': this.data.instruments,
            'oficios': Object.values(this.data.tools)
        };
    }

    setupClassEquipmentPatterns() {
        // Padrões de equipamento por classe - simplificados e diretos
        this.classPatterns = {
            // Arcanista: foco em magia
            'arcanista': () => {
                const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.magiaequip)],
                    () => [this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.magiaequip), 
                          this.getRandomItem(this.weaponCategories.armas_leve)]
                ];
                return this.getRandomItem(patterns)();
            },

            // Bárbaro: foco em armas pesadas/exóticas
            'bárbaro': () => {
                const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.armas_leve), 
                          this.getRandomItem(this.weaponCategories.armas_leve)],
                    () => [this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.armas_exoticas)],
                    () => [this.getRandomItem(this.weaponCategories.armas), 
                          this.getRandomItem(this.weaponCategories.escudos)],
                    () => this.getRandomItems(this.weaponCategories.armas, 2, true)
                ];
                return this.getRandomItem(patterns)();
            },

            // Bardo: foco em instrumentos
            'bardo': () => {
                const patterns = [
                    () => this.getRandomItems(this.weaponCategories.instrumentos, 2, true),
                    () => [this.getRandomItem(this.weaponCategories.instrumentos), 
                          this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.instrumentos), 'Espada Canora'],
                    () => [this.getRandomItem(this.weaponCategories.instrumentos), 
                          this.getRandomItem(this.weaponCategories.magiaequip)]
                ];
                return this.getRandomItem(patterns)();
            },

            // Cavaleiro e Guerreiro: combate tradicional
            'cavaleiro': this.createCombatPattern(),
            'guerreiro': this.createCombatPattern(),
            'nobre': this.createCombatPattern(),

            // Clérigo: combate com símbolos sagrados
            'clérigo': this.createDivinePattern(),

            // Druida: natureza e magia
            'druida': () => {
                const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.magiaequip)],
                    () => ['Armas Naturais'],
                    () => ['Kit de Medicamentos', this.getRandomItem(this.weaponCategories.magiaequip)],
                    () => [this.getRandomItem(['Bastão de Madeira', 'Foice', 'Machado de Lenha'])]
                ];
                return this.getRandomItem(patterns)();
            },

            // Ladino: armas leves e kits
            'ladino': () => {
                const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.armas_leve), 
                          this.getRandomItem(this.weaponCategories.armas_leve)],
                    () => ['Adaga', this.getRandomItem(this.weaponCategories.armas)],
                    () => ['Kit de Ladrão', this.getRandomItem(this.weaponCategories.armas_leve)],
                    () => [this.getRandomItem(this.weaponCategories.armas)]
                ];
                return this.getRandomItem(patterns)();
            },

            // Lutador: combate desarmado
            'lutador': () => {
                const patterns = [
                    () => ['Manoplas'],
                    () => ['Punho de Macaco'],
                    () => ['Soqueira'],
                    () => ['Armas Improvisadas'],
                    () => ['Mãos Vazias']
                ];
                return this.getRandomItem(patterns)();
            },

            // Místico: magia e armas
            'místico': () => {
                const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.armas), 
                          this.getRandomItem(this.weaponCategories.magiaequip)],
                    () => [this.getRandomItem(this.weaponCategories.magiaequip)],
                    () => ['Manoplas']
                ];
                return this.getRandomItem(patterns)();
            },

            // Patrulheiro: armas à distância
            'patrulheiro': () => {
                const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.armas_distancia)],
                    () => [this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.armas_exoticas)],
                    () => [this.getRandomItem(this.weaponCategories.armas), 
                          this.getRandomItem(this.weaponCategories.escudos)]
                ];
                return this.getRandomItem(patterns)();
            },

            // Artífice: ferramentas e engenhocas
            'artífice': () => {
                const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.oficios)],
                    () => [this.getRandomItem(this.weaponCategories.oficios), 
                          this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.armas_fogo)],
                    () => [this.getRandomItem(this.weaponCategories.armas_fogo), 
                          this.getRandomItem(this.weaponCategories.armas)]
                ];
                return this.getRandomItem(patterns)();
            },

            // Atirador: armas de fogo (implementação básica)
            'atirador': () => {
                const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.armas_fogo)],
                    () => [this.getRandomItem(this.weaponCategories.armas_fogo), 
                          this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.armas)]
                ];
                return this.getRandomItem(patterns)();
            }
        };
    }

    // Padrão compartilhado para classes de combate tradicional
    createCombatPattern() {
        return () => {
            const patterns = [
                () => [this.getRandomItem(this.weaponCategories.armas)],
                () => [this.getRandomItem(this.weaponCategories.armas), 
                      this.getRandomItem(this.weaponCategories.escudos)],
                () => this.getRandomItems(this.weaponCategories.armas, 2, true),
                () => [this.getRandomItem(this.weaponCategories.armas_leve), 
                      this.getRandomItem(this.weaponCategories.armas_leve)]
            ];
            return this.getRandomItem(patterns)();
        };
    }

    createDivinePattern() {
        const patterns = [
                    () => [this.getRandomItem(this.weaponCategories.armas_leve), 
                          this.getRandomItem(this.weaponCategories.armas_leve)],
                    () => [this.getRandomItem(this.weaponCategories.armas)],
                    () => [this.getRandomItem(this.weaponCategories.armas), 
                          this.getRandomItem(this.weaponCategories.escudos)],
                    () => ['Símbolo Sagrado', this.getRandomItem(this.weaponCategories.armas)],
                    () => ['Arma Favorita de sua devoção']
                ];
                return this.getRandomItem(patterns)();
    }

    // Métodos auxiliares
    getRandomItem(array) {
        if (!array || array.length === 0) return null;
        return array[Math.floor(Math.random() * array.length)];
    }

    getRandomItems(array, count, unique = false) {
        if (!array || array.length === 0 || count <= 0) return [];
        
        if (unique && count <= array.length) {
            const shuffled = [...array].sort(() => 0.5 - Math.random());
            return shuffled.slice(0, count);
        }
        
        let items = [];
        for (let i = 0; i < count; i++) {
            items.push(this.getRandomItem(array));
        }
        return items;
    }

    // Geração principal
    generateForClass(className, count) {
        const classInfo = this.data.classEquipmentPreferences[className];
        if (!classInfo) return this.generateRandomSet(count);

        // Gera equipamentos específicos da classe
        const classPattern = this.classPatterns[className];
        let equipment = classPattern ? classPattern() : [];
        
        // Preenche com itens adicionais se necessário
        while (equipment.length < count) {
            const usePrimary = Math.random() < 0.6;
            const types = usePrimary ? classInfo.primary : classInfo.secondary;
            
            if (types.length > 0) {
                const type = this.getRandomItem(types);
                equipment.push(this.generateItemOfType(type));
            } else {
                equipment.push(this.generateRandomItem());
            }
        }
        
        // Formata e retorna
        return equipment.slice(0, count).map(item => 
            this.formatItem(item, 'equipment', true)
        );
    }

    // Gera um item aleatório de qualquer tipo
    generateRandomItem() {
        const types = Object.keys(this.data.equipmentTypes);
        const type = this.getRandomItem(types);
        return this.generateItemOfType(type);
    }

    // Gera item de tipo específico
    generateItemOfType(type) {
        const generators = {
            'weapon': () => this.getRandomItem(this.getAllWeapons()),
            'armor': () => this.getRandomItem(this.getAllArmors()),
            'shield': () => this.getRandomItem(this.data.shields),
            'magic': () => this.getRandomItem(this.data.magicEquipment),
            'tool': () => this.getRandomItem(Object.values(this.data.tools)),
            'instrument': () => this.getRandomItem(this.data.instruments),
            'clothing': () => this.getRandomItem(this.data.clothing),
            'accessory': () => this.getRandomItem(this.data.accessories),
            'consumable': () => this.getRandomItem(this.data.consumables),
            'container': () => this.getRandomItem(this.data.containers)
        };
        
        return generators[type] ? generators[type]() : 'Item Desconhecido';
    }

    // Formata item com detalhes
    formatItem(item, itemType, includeDetails) {
        if (!includeDetails || !item) return item || 'Item';
        
        // Itens especiais não recebem formatação extra
        const specialItems = [
            'Símbolo Sagrado', 'Espada Canora', 'Manoplas', 
            'Armas Naturais', 'Armas Improvisadas', 'Mãos Vazias',
            'Kit de Medicamentos', 'Kit de Ladrão', 'Adaga', 
            'Cinquedea', 'Shuriken'
        ];
        
        if (specialItems.includes(item)) {
            return item;
        }
        
        let formatted = item;
        
        // Adiciona material (70% das vezes)
        if (Math.random() < 0.7) {
            const material = this.getRandomItem(this.data.materials);
            formatted = `${formatted} de ${material}`;
        }
        
        // Adiciona condição (50% das vezes)
        if (Math.random() < 0.5) {
            const condition = this.getRandomItem(this.data.conditions);
            formatted = `${formatted} (${condition})`;
        }
        
        // Adiciona qualidade (30% das vezes)
        if (Math.random() < 0.3) {
            const quality = this.getRandomItem(this.data.qualities);
            formatted = `${quality} ${formatted}`;
        }
        
        return formatted;
    }

    // Métodos auxiliares para listas completas
    getAllWeapons() {
        return [
            ...this.data.weapons.simple,
            ...this.data.weapons.martial,
            ...this.data.weapons.twoHanded,
            ...this.data.weapons.ranged,
            ...this.data.weapons.exotic,
            ...this.data.weapons.firearm
        ];
    }

    getAllArmors() {
        return [
            ...this.data.armors.light,
            ...this.data.armors.medium,
            ...this.data.armors.heavy
        ];
    }

    // Métodos existentes mantidos para compatibilidade
    generateRandomSet(count) {
        let equipment = [];
        for (let i = 0; i < count; i++) {
            equipment.push(this.generateRandomItem());
        }
        return equipment.map(item => this.formatItem(item, 'item', true));
    }

    generateFullInventory(className) {
        const classInfo = this.data.classEquipmentPreferences[className];
        if (!classInfo) return this.generateRandomInventory();

        // Equipamento principal (4-6 itens)
        const mainCount = 4 + Math.floor(Math.random() * 3);
        const mainEquipment = this.generateForClass(className, mainCount);
        
        // Bolsa com itens diversos
        const backpack = this.generateBackpack();
        
        // Dinheiro baseado na classe
        const money = this.generateMoney(className);
        
        // Descrição e valor
        const description = this.generateInventoryDescription(className, mainEquipment, backpack, money);
        const value = this.calculateInventoryValue(mainEquipment, backpack, money);

        return {
            mainEquipment,
            backpack,
            money,
            description,
            value
        };
    }

    generateBackpack() {
        const container = this.getRandomItem(this.data.containers);
        const itemCount = 3 + Math.floor(Math.random() * 5);
        const items = this.generateRandomSet(itemCount);
        return { container, items };
    }

    generateMoney(className) {
        const baseValues = {
            'nobre': { gold: 50, silver: 100, copper: 200 },
            'cavaleiro': { gold: 30, silver: 75, copper: 150 },
            'arcanista': { gold: 20, silver: 50, copper: 100 },
            'clérigo': { gold: 15, silver: 75, copper: 150 },
            'guerreiro': { gold: 10, silver: 50, copper: 100 },
            'ladino': { gold: 5, silver: 25, copper: 50 },
            'bárbaro': { gold: 2, silver: 10, copper: 25 },
            'default': { gold: 10, silver: 25, copper: 50 }
        };

        const money = baseValues[className] || baseValues.default;
        const vary = (value) => {
            const min = Math.floor(value * 0.7);
            const max = Math.ceil(value * 1.3);
            return min + Math.floor(Math.random() * (max - min + 1));
        };

        return {
            gold: vary(money.gold),
            silver: vary(money.silver),
            copper: vary(money.copper),
            platinum: Math.random() < 0.2 ? Math.floor(Math.random() * 3) + 1 : 0,
            formatted() {
                let parts = [];
                if (this.platinum > 0) parts.push(`${this.platinum} platina`);
                if (this.gold > 0) parts.push(`${this.gold} ouro`);
                if (this.silver > 0) parts.push(`${this.silver} prata`);
                if (this.copper > 0) parts.push(`${this.copper} cobre`);
                return parts.join(', ');
            }
        };
    }

    generateInventoryDescription(className, mainEquipment, backpack, money) {
        const classInfo = this.data.classEquipmentPreferences[className];
        const classNameFormatted = classInfo ? classInfo.name : className;

        let desc = `Inventário para ${classNameFormatted}. Inclui: `;
        
        if (mainEquipment.length > 0) {
            const firstItems = mainEquipment.slice(0, 2).map(item => 
                typeof item === 'string' ? item.split('(')[0].trim() : item
            );
            desc += firstItems.join(', ');
            if (mainEquipment.length > 2) {
                desc += ` e mais ${mainEquipment.length - 2} itens`;
            }
        }

        if (backpack) {
            desc += `. Na ${backpack.container.toLowerCase()} há ${backpack.items.length} itens diversos`;
        }

        if (money) {
            desc += `. Possui ${money.formatted()}`;
        }

        return desc + '.';
    }

    calculateInventoryValue(mainEquipment, backpack, money) {
        let value = 0;
        value += mainEquipment.length * 50;
        if (backpack) value += backpack.items.length * 10;
        if (money) {
            value += money.platinum * 1000;
            value += money.gold * 100;
            value += money.silver * 10;
            value += money.copper;
        }
        return Math.round(value);
    }

    generateRandomInventory() {
        const mainEquipment = this.generateRandomSet(5);
        const backpack = this.generateBackpack();
        const money = this.generateMoney('default');
        
        return {
            mainEquipment,
            backpack,
            money,
            description: 'Inventário aleatório para um aventureiro.',
            value: this.calculateInventoryValue(mainEquipment, backpack, money)
        };
    }

    // Filtro por tipo (para as opções rápidas)
    filterByType(type, count) {
        let items = [];
        
        switch (type) {
            case 'weapon':
                items = this.getRandomItems(this.getAllWeapons(), count);
                break;
            case 'armor':
                items = this.getRandomItems(this.getAllArmors(), count);
                break;
            case 'magic':
                items = this.getRandomItems(this.data.magicEquipment, count);
                break;
            case 'tool':
                items = this.getRandomItems(Object.values(this.data.tools), count);
                break;
            case 'all':
                const allItems = [
                    ...this.getAllWeapons(),
                    ...this.getAllArmors(),
                    ...this.data.shields,
                    ...this.data.magicEquipment,
                    ...this.data.instruments,
                    ...Object.values(this.data.tools),
                    ...this.data.clothing,
                    ...this.data.accessories,
                    ...this.data.consumables,
                    ...this.data.containers
                ];
                items = this.getRandomItems(allItems, count);
                break;
            default:
                items = this.generateRandomSet(count);
        }
        
        return items.map(item => this.formatItem(item, type, true));
    }
}

// ================ EQUIPMENT UI CLASS ================
class EquipmentUI {
    constructor(generator, containerId) {
        this.generator = generator;
        this.containerId = containerId;
        this.storageKey = 'myraEquipmentHistory';
        this.currentResult = null;
    }

    renderMainInterface(options = {}) {
        const container = document.getElementById(this.containerId);
        if (!container) return;

        const defaultOptions = {
            showTitle: true,
            showHistory: true,
            compactMode: false
        };

        const opts = { ...defaultOptions, ...options };

        container.innerHTML = `
            ${opts.showTitle ? `
                <div class="generator-header">
                    <h2>🎒 Gerador de Equipamentos</h2>
                    <button class="toggle-controls-btn">
                        <span class="icon">▼</span>
                        <span class="text">Mostrar Controles</span>
                    </button>
                </div>
            ` : ''}
            
            <div class="generator-controls">
                <div class="controls-grid">
                    <div class="control-group">
                        <h3>⚔️ Tipo de Geração</h3>
                        <div class="control-row">
                            <select id="equipment-type-select" class="form-select">
                                <option value="class">🎭 Por Classe</option>
                                <option value="weapon">🗡️ Armas</option>
                                <option value="armor">🛡️ Armaduras</option>
                                <option value="magic">✨ Itens Mágicos</option>
                                <option value="tool">🛠️ Ferramentas</option>
                                <option value="all">🎒 Todos os Itens</option>
                                <option value="random">🎲 Aleatório Completo</option>
                                <option value="inventory">📦 Inventário Completo</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="control-group" id="class-select-group">
                        <h3>🎭 Classe</h3>
                        <div class="control-row">
                            <select id="equipment-class-select" class="form-select">
                                <option value="random">🎲 Aleatório</option>
                                ${Object.entries(this.generator.data.classEquipmentPreferences)
                                    .map(([id, data]) => 
                                        `<option value="${id}">${data.name}</option>`
                                    ).join('')}
                            </select>
                        </div>
                    </div>
                    
                    <div class="control-group">
                        <h3>📦 Quantidade</h3>
                        <div class="control-row">
                            <select id="equipment-count-select" class="form-select">
                                <option value="3">3 Itens</option>
                                <option value="5" selected>5 Itens</option>
                                <option value="8">8 Itens</option>
                                <option value="10">10 Itens</option>
                                <option value="inventory">Inventário Completo</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="control-group">
                        <h3>🎨 Opções</h3>
                        <div class="control-row">
                            <label class="checkbox-label">
                                <input type="checkbox" id="include-details" checked>
                                Incluir detalhes
                            </label>
                        </div>
                        <div class="control-row">
                            <label class="checkbox-label">
                                <input type="checkbox" id="include-backpack" checked>
                                Incluir bolsa
                            </label>
                        </div>
                        <div class="control-row">
                            <label class="checkbox-label">
                                <input type="checkbox" id="include-money" checked>
                                Incluir dinheiro
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="action-buttons">
                <button id="generate-equipment-btn" class="btn btn-primary">
                    🎲 Gerar
                </button>
                <button id="save-equipment-btn" class="btn btn-secondary">
                    💾 Salvar
                </button>
                <button id="clear-equipment-btn" class="btn btn-danger">
                    🗑️ Limpar
                </button>
                ${opts.compactMode ? '' : `
                    <button id="quick-weapons-btn" class="btn btn-small">
                        🗡️ 5 Armas
                    </button>
                    <button id="quick-armor-btn" class="btn btn-small">
                        🛡️ 3 Armaduras
                    </button>
                `}
            </div>
            
            <div class="generator-output">
                <div class="output-header">
                    <h2>📦 Resultado</h2>
                    <div class="output-actions">
                        <button id="copy-output-btn" class="btn btn-small">📋 Copiar</button>
                    </div>
                </div>
                <div class="output-content" id="equipment-output-content">
                    <p class="placeholder">Clique em "Gerar" para começar!</p>
                </div>
            </div>
            
            ${opts.showHistory ? `
                <div class="generator-history">
                    <div class="history-header">
                        <h3>📜 Histórico</h3>
                        <button id="clear-history-btn" class="btn btn-small">Limpar</button>
                    </div>
                    <div id="equipment-history-list" class="history-list">
                        <p class="empty-history">Nenhum item salvo ainda.</p>
                    </div>
                </div>
            ` : ''}
        `;

        this.setupEventListeners();
        this.updateHistoryDisplay();
        this.toggleControls();
    }

    setupEventListeners() {
        document.getElementById('generate-equipment-btn')?.addEventListener('click', () => this.generate());
        document.getElementById('save-equipment-btn')?.addEventListener('click', () => this.saveCurrent());
        document.getElementById('clear-equipment-btn')?.addEventListener('click', () => this.clearOutput());
        document.getElementById('copy-output-btn')?.addEventListener('click', () => this.copyOutput());
        document.getElementById('clear-history-btn')?.addEventListener('click', () => this.clearHistory());
        document.getElementById('quick-weapons-btn')?.addEventListener('click', () => this.quickGenerate('weapon', 5));
        document.getElementById('quick-armor-btn')?.addEventListener('click', () => this.quickGenerate('armor', 3));
        
        document.getElementById('equipment-type-select')?.addEventListener('change', (e) => 
            this.handleTypeChange(e.target.value));
        
        document.querySelector('.toggle-controls-btn')?.addEventListener('click', () => 
            this.toggleControls());

        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'g') {
                e.preventDefault();
                this.generate();
            }
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                this.saveCurrent();
            }
            if (e.ctrlKey && e.key === 'c' && document.activeElement.id === 'equipment-output-content') {
                e.preventDefault();
                this.copyOutput();
            }
        });
    }

    generate() {
        const type = document.getElementById('equipment-type-select')?.value || 'class';
        const className = document.getElementById('equipment-class-select')?.value || 'random';
        const count = document.getElementById('equipment-count-select')?.value || '5';
        const includeDetails = document.getElementById('include-details')?.checked || true;
        
        let result, title;

        switch(type) {
            case 'class':
                const actualClass = className === 'random' ? 
                    this.getRandomClass() : className;
                if (count === 'inventory') {
                    result = this.generator.generateFullInventory(actualClass);
                    title = `Inventário de ${this.formatClassName(actualClass)}`;
                    this.displayInventory(result, title);
                } else {
                    result = this.generator.generateForClass(actualClass, parseInt(count));
                    title = `Equipamentos para ${this.formatClassName(actualClass)}`;
                    this.displayEquipment(result, title, includeDetails);
                }
                break;
                
            case 'inventory':
                const invClass = className === 'random' ? this.getRandomClass() : className;
                result = this.generator.generateFullInventory(invClass);
                title = `Inventário Completo de ${this.formatClassName(invClass)}`;
                this.displayInventory(result, title);
                break;
                
            case 'random':
                result = this.generator.generateRandomSet(parseInt(count) || 5);
                title = 'Equipamentos Aleatórios';
                this.displayEquipment(result, title, includeDetails);
                break;
                
            default:
                result = this.generator.filterByType(type, parseInt(count) || 5);
                title = `${this.getTypeName(type)}`;
                this.displayEquipment(result, title, includeDetails);
        }

        this.currentResult = { result, title, type };
    }

    quickGenerate(type, count) {
        const result = this.generator.filterByType(type, count);
        const title = `${count} ${this.getTypeName(type)}`;
        this.displayEquipment(result, title, true);
        this.currentResult = { result, title, type: 'quick' };
    }

    displayEquipment(equipment, title, includeDetails = true) {
        const output = document.getElementById('equipment-output-content');
        if (!output) return;
        
        const formattedEquipment = equipment.map(item => 
            typeof item === 'string' ? item : this.generator.formatItem(item, 'item', includeDetails)
        );
        
        output.innerHTML = `
            <div class="equipment-result">
                <div class="result-header">
                    <h3>${title}</h3>
                    <span class="item-count">${equipment.length} itens</span>
                </div>
                <div class="result-body">
                    <ul class="equipment-list">
                        ${formattedEquipment.map(item => `
                            <li class="equipment-item">
                                <span class="item-icon">${this.getItemIcon(item)}</span>
                                <span class="item-name">${item}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                <div class="result-footer">
                    <small>Gerado em ${new Date().toLocaleTimeString()}</small>
                </div>
            </div>
        `;
    }

    displayInventory(inventory, title) {
        const output = document.getElementById('equipment-output-content');
        if (!output) return;
        
        output.innerHTML = `
            <div class="inventory-result">
                <div class="inventory-header">
                    <h3>${title}</h3>
                    <span class="inventory-value">💰 Valor: ~${inventory.value} moedas</span>
                </div>
                
                <div class="inventory-section">
                    <h4><span class="section-icon">⚔️</span> Equipamento Principal</h4>
                    <ul class="inventory-list">
                        ${inventory.mainEquipment.map(item => `
                            <li>${typeof item === 'string' ? item : this.generator.formatItem(item, 'item', true)}</li>
                        `).join('')}
                    </ul>
                </div>
                
                ${inventory.backpack ? `
                    <div class="inventory-section">
                        <h4><span class="section-icon">🎒</span> ${inventory.backpack.container}</h4>
                        <ul class="inventory-list">
                            ${inventory.backpack.items.map(item => `
                                <li>${typeof item === 'string' ? item : this.generator.formatItem(item, 'item', true)}</li>
                            `).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                ${inventory.money ? `
                    <div class="inventory-section">
                        <h4><span class="section-icon">💰</span> Dinheiro</h4>
                        <div class="money-display">
                            <span class="money gold">${inventory.money.gold} Ouro</span>
                            <span class="money silver">${inventory.money.silver} Prata</span>
                            <span class="money copper">${inventory.money.copper} Cobre</span>
                            ${inventory.money.platinum > 0 ? 
                                `<span class="money platinum">${inventory.money.platinum} Platina</span>` : ''}
                        </div>
                        <p class="money-total">Total: ${inventory.money.formatted()}</p>
                    </div>
                ` : ''}
                
                <div class="inventory-section">
                    <h4><span class="section-icon">📝</span> Descrição</h4>
                    <p class="inventory-description">${inventory.description}</p>
                </div>
                
                <div class="inventory-footer">
                    <small>Inventário gerado em ${new Date().toLocaleString()}</small>
                </div>
            </div>
        `;
    }

    handleTypeChange(type) {
        const classGroup = document.getElementById('class-select-group');
        if (classGroup) {
            classGroup.style.display = (type === 'class' || type === 'inventory') ? 'block' : 'none';
        }
        
        const countSelect = document.getElementById('equipment-count-select');
        if (countSelect) {
            if (type === 'inventory') {
                countSelect.value = 'inventory';
                countSelect.disabled = true;
            } else {
                countSelect.disabled = false;
            }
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

    saveCurrent() {
        if (!this.currentResult) {
            this.showMessage('Nenhum resultado para salvar!', 'warning');
            return;
        }
        
        const history = this.loadHistory();
        const entry = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            ...this.currentResult,
            type: this.currentResult.type || 'equipment'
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
            historyList.innerHTML = '<p class="empty-history">Nenhum item salvo ainda.</p>';
            return;
        }
        
        historyList.innerHTML = history.slice(0, 10).map(entry => `
            <div class="history-item" data-id="${entry.id}">
                <div class="history-item-header">
                    <strong>${entry.title}</strong>
                    <small>${new Date(entry.timestamp).toLocaleDateString()}</small>
                </div>
                <div class="history-item-body">
                    <p>${Array.isArray(entry.result) ? 
                        entry.result.slice(0, 2).join(', ') + 
                        (entry.result.length > 2 ? '...' : '') : 
                        'Inventário'}</p>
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
            this.currentResult = entry;
            
            if (entry.type === 'inventory' || entry.result.mainEquipment) {
                this.displayInventory(entry.result, entry.title);
            } else {
                this.displayEquipment(entry.result, entry.title, true);
            }
            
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

    clearOutput() {
        const output = document.getElementById('equipment-output-content');
        if (output) {
            output.innerHTML = '<p class="placeholder">Clique em "Gerar" para começar!</p>';
            this.currentResult = null;
        }
    }

    copyOutput() {
        const output = document.getElementById('equipment-output-content');
        if (!output) return;
        
        const text = output.innerText;
        navigator.clipboard.writeText(text)
            .then(() => this.showMessage('Copiado para a área de transferência!', 'success'))
            .catch(() => this.showMessage('Erro ao copiar!', 'error'));
    }

    showMessage(text, type = 'info') {
        alert(`${type.toUpperCase()}: ${text}`);
    }

    getRandomClass() {
        const classes = Object.keys(this.generator.data.classEquipmentPreferences);
        return classes[Math.floor(Math.random() * classes.length)];
    }

    formatClassName(className) {
        const classData = this.generator.data.classEquipmentPreferences[className];
        return classData?.name || className;
    }

    getTypeName(type) {
        const typeNames = {
            'weapon': 'Armas',
            'armor': 'Armaduras',
            'magic': 'Itens Mágicos',
            'tool': 'Ferramentas',
            'all': 'Todos os Itens',
            'random': 'Aleatório'
        };
        return typeNames[type] || type;
    }

    getItemIcon(item) {
        if (typeof item !== 'string') return '📦';
        
        if (item.includes('Espada') || item.includes('Machado') || item.includes('Lança')) return '🗡️';
        if (item.includes('Arco') || item.includes('Besta')) return '🏹';
        if (item.includes('Pistola') || item.includes('Mosquete')) return '🔫';
        if (item.includes('Armadura') || item.includes('Cota')) return '🛡️';
        if (item.includes('Escudo')) return '🛡️';
        if (item.includes('Poção') || item.includes('Elixir')) return '🧪';
        if (item.includes('Kit')) return '🛠️';
        if (item.includes('Instrumento') || item.includes('Alaúde') || item.includes('Tambor')) return '🎵';
        if (item.includes('Roupa') || item.includes('Traje')) return '👕';
        if (item.includes('Anel') || item.includes('Colar')) return '💎';
        
        return '📦';
    }
}

// ================ AUTO-INITIALIZATION ================
console.log('🏁 Equipment bundle loaded, waiting for DOM...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM ready, initializing equipment generator...');
    
    const container = document.getElementById('equipment-generator');
    if (container) {
        try {
            const generator = new EquipmentGenerator(EquipmentData);
            const ui = new EquipmentUI(generator, 'equipment-generator');
            ui.renderMainInterface({
                showTitle: true,
                showHistory: true,
                compactMode: false
            });
            
            window.equipmentGenerator = generator;
            window.equipmentUI = ui;
            
            console.log('🎉 Equipment Generator ready!');
        } catch (error) {
            console.error('❌ Error initializing equipment generator:', error);
            container.innerHTML = `
                <div class="generator-error">
                    <h3>Erro no Gerador de Equipamentos</h3>
                    <p>${error.message}</p>
                    <p>Por favor, recarregue a página.</p>
                </div>
            `;
        }
    } else {
        console.log('ℹ️ No equipment generator container on this page');
    }
});