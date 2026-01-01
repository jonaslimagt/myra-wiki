// ================ equipment-data.js ================
const EquipmentData = {
    version: '1.0',
    lastUpdated: '2024-01-12',
    
    // Tipos de equipamentos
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
    
    // Classes e seus equipamentos preferenciais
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
    
    // Armas por categoria
    weapons: {
        // Armas simples (uma mão)
        'simple': [
            'Adaga', 'Adaga Oposta', 'Azagaia', 'Cimitarra', 'Cinquedea', 'Clava',
            'Espada Curta', 'Espada Canora', 'Espadim', 'Florete', 'Foice',
            'Gládio', 'Katar', 'Khanjar', 'Kopesh', 'Lança', 'Maça',
            'Maça-Estrela', 'Maça de Guerra', 'Machado de Batalha', 'Machado de Lenha',
            'Mangual', 'Manopla', 'Neko-te', 'Picareta', 'Porrete', 'Punhal',
            'Rapieira', 'Sabre Élfico', 'Shuriken', 'Wakizashi', 'Soqueira'
        ],
        
        // Armas marciais (uma mão)
        'martial': [
            'Espada Longa', 'Espada Bastarda', 'Machado de Guerra', 'Maça de Guerra',
            'Martelo de Guerra', 'Machado Anão', 'Machado Táurico', 'Rapieira',
            'Sabre Élfico', 'Katana', 'Wakizashi', 'Kopesh'
        ],
        
        // Armas de duas mãos
        'twoHanded': [
            'Alabarda', 'Arco de Guerra', 'Arco Longo', 'Bacamarte',
            'Besta Pesada', 'Bordão', 'Espada Bastarda', 'Espada Longa',
            'Gadanho', 'Katana', 'Lança de Justa', 'Lança Montada',
            'Maça de Guerra', 'Machado de Guerra', 'Machado de Haste',
            'Machado Táurico', 'Malho', 'Marrão', 'Martelo de Guerra',
            'Martelo Longo', 'Martelo Meteoro', 'Montante', 'Pique',
            'Tacape', 'Tetsubo'
        ],
        
        // Armas à distância
        'ranged': [
            'Arco Curto', 'Arco de Guerra', 'Arco Longo', 'Arpão', 'Azagaia',
            'Besta Leve', 'Besta Pesada', 'Besta de Repetição', 'Boleadeira',
            'Bumerangue', 'Chakram', 'Estilingue', 'Machadinha', 'Shuriken',
            'Zarabatana', 'Dardo e Corda'
        ],
        
        // Armas exóticas
        'exotic': [
            'Açoite', 'Arpão', 'Corrente de Espinhos', 'Dardo e Corda',
            'Espada Bastarda', 'Espada de Execução', 'Katana',
            'Lança de Falange', 'Maça de Guerra', 'Machado Anão',
            'Machado de Haste', 'Machado Táurico', 'Marrão',
            'Martelo Meteoro', 'Rapieira', 'Rede', 'Sabre Élfico', 'Wakizashi'
        ],
        
        // Armas de fogo
        'firearm': [
            'Arcabuz', 'Bacamarte', 'Canhão Portátil', 'Garrucha',
            'Lança-Chamas', 'Mosquete', 'Pistola', 'Pistola-Punhal',
            'Pistola-Tambor', 'Traque'
        ],
        
        // Armas de corpo a corpo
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
    
    // Armaduras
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
    
    // Escudos
    shields: [
        'Broquel', 'Escudo de Couro', 'Escudo Leve', 'Escudo Pesado',
        'Escudo Torre', 'Escudo Prancha', 'Escudo de Metal', 'Escudo de Madeira Reforçada'
    ],
    
    // Equipamentos mágicos
    magicEquipment: [
        'Amuleto', 'Cajado Mágico', 'Componentes Mágicos', 'Cristal',
        'Grimório', 'Orbe', 'Pingente Mágico', 'Relicário', 'Tomo',
        'Totem', 'Varinha Mágica', 'Anel Mágico', 'Bracelete Mágico',
        'Coroa Mágica', 'Manto Mágico', 'Espelho Mágico', 'Pó Mágico'
    ],
    
    // Instrumentos musicais
    instruments: [
        'Alaúde', 'Asalato', 'Banjo', 'Berimbau', 'Bongô', 'Caixa', 'Cajón',
        'Cavaquinho', 'Castanholas', 'Cigar Box Guitar', 'Clarinete', 'Contrabaixo',
        'Corneta', 'Cuíca', 'Diapasão', 'Escaleta', 'Flauta', 'Gaita',
        'Gaita de Fole', 'Gizos', 'Harpa', 'Harpa de Boca', 'Hurdy Gurdy',
        'Kazoo', 'Lira', 'Maracas', 'Matraca', 'Oboé', 'Pandeiro', 'Sanfona',
        'Tambor', 'Tamborim', 'Triângulo', 'Trombeta', 'Trompa', 'Trompete',
        'Viola', 'Violino', 'Violoncelo', 'Washboard', 'Xilófone', 'Zabumba'
    ],
    
    // Kits/Ferramentas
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
    
    // Trajes
    clothing: [
        'Roupas Camufladas', 'Roupas da Corte', 'Avental de Cozinheiro',
        'Kit de Fantasias', 'Roupas de Plebeu', 'Roupas de Viajante',
        'Túnicas de Sacerdote', 'Uniforme Militar', 'Traje de Nobre',
        'Roupas de Mercador', 'Traje de Aventureiro', 'Traje de Gala',
        'Roupas de Trabalho', 'Traje Cerimonial', 'Roupas de Festeiro',
        'Traje de Caçador', 'Roupas de Mago', 'Traje de Assassino',
        'Roupas de Marinheiro', 'Traje de Estudioso'
    ],
    
    // Acessórios
    accessories: [
        'Anel de Selo', 'Brincos', 'Colar', 'Broche', 'Cinto de Utensílios',
        'Capa', 'Capuz', 'Chapéu', 'Luvas', 'Óculos', 'Monóculo',
        'Mochila', 'Bolsa de Componentes', 'Bolsa de Moedas', 'Bracelete',
        'Tiara', 'Máscara', 'Cinto', 'Carteira', 'Estojo', 'Coldre',
        'Bandana', 'Lenço', 'Cachecol', 'Cinto de Ferramentas', 'Bandoleira'
    ],
    
    // Consumíveis
    consumables: [
        'Poção de Cura Menor', 'Poção de Cura', 'Poção de Cura Maior',
        'Poção de Mana', 'Poção de Força', 'Poção de Invisibilidade',
        'Óleo de Arma', 'Veneno', 'Antídoto', 'Fórmula Alquímica',
        'Incenso Sagrado', 'Pergaminho', 'Vela Bendita', 'Runa de Proteção',
        'Pílula de Cura', 'Elixir de Vigor', 'Óleo Flamejante',
        'Veneno Paralisante', 'Poção de Resistência', 'Essência de Cura'
    ],
    
    // Bolsas/Contêineres
    containers: [
        'Algibeira', 'Baú', 'Bolsa', 'Bornal', 'Cesta', 'Maleta',
        'Mochila', 'Saco', 'Odre', 'Estojo', 'Cofre', 'Caixa',
        'Bolsa de Couro', 'Mochila de Aventura', 'Saco de Dormir',
        'Cantil', 'Bolsa de Componentes', 'Bolsa de Munição'
    ],
    
    // Materiais
    materials: [
        'Aço', 'Bronze', 'Cobre', 'Couro', 'Ébano', 'Ferro',
        'Mithril', 'Ouro', 'Platina', 'Prata', 'Madeira', 'Osso',
        'Pele', 'Seda', 'Lã', 'Algodão', 'Linho', 'Veludo',
        'Adamante', 'Cristal', 'Jade', 'Marfim', 'Obsidiana'
    ],
    
    // Condições
    conditions: [
        'Novo', 'Usado', 'Bem Conservado', 'Desgastado', 'Antigo',
        'Rústico', 'Elegante', 'Ornamentado', 'Simples', 'Luxuoso',
        'Comum', 'Sujo', 'Limpo', 'Polido', 'Oxidado', 'Cuidado',
        'Negligenciado', 'Valioso', 'Barato', 'Raro'
    ],
    
    // Encantamentos/Qualidades
    qualities: [
        'Comum', 'Incomum', 'Raro', 'Épico', 'Lendário',
        'Mágico', 'Abençoado', 'Amaldiçoado', 'Encantado',
        'Elemental', 'Sagrado', 'Profano', 'Arcana', 'Divina',
        'Demoníaca', 'Celestial', 'Infernal', 'Antiga', 'Moderno',
        'Artesanal', 'Industrial'
    ],
    
    // Adjetivos para itens
    adjectives: [
        'Afiado', 'Resistente', 'Leve', 'Pesado', 'Ágil', 'Lento',
        'Brilhante', 'Fosco', 'Colorido', 'Monocromático', 'Decorado',
        'Simples', 'Complexo', 'Preciso', 'Impreciso', 'Confortável',
        'Desconfortável', 'Flexível', 'Rígido', 'Duravel', 'Fragil'
    ],
    
    // Cores
    colors: [
        'Vermelho', 'Azul', 'Verde', 'Amarelo', 'Preto', 'Branco',
        'Prata', 'Dourado', 'Bronze', 'Cobre', 'Púrpura', 'Laranja',
        'Rosa', 'Marrom', 'Cinza', 'Turquesa', 'Índigo', 'Violeta',
        'Âmbar', 'Esmeralda', 'Rubi', 'Safira', 'Topázio', 'Opala'
    ]
};

// Exportar para uso em outros arquivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EquipmentData;
} else if (typeof window !== 'undefined') {
    window.EquipmentData = EquipmentData;
}

// ================ equipment-generator.js ================
// js/equipment-test.js
/**
 * Testes avançados para o Gerador de Equipamentos
 * Este arquivo pode ser executado no console do navegador para testes
 */

class AdvancedEquipmentTester {
    constructor() {
        this.generator = new EquipmentGenerator(EquipmentData);
        this.results = [];
    }
    
    // Teste de performance
    performanceTest(iterations = 1000) {
        console.time('performanceTest');
        for (let i = 0; i < iterations; i++) {
            this.generator.generateForClass('guerreiro', 5);
        }
        console.timeEnd('performanceTest');
        return `Performance: ${iterations} iterações concluídas`;
    }
    
    // Teste de distribuição
    distributionTest(type, samples = 1000) {
        const counts = {};
        
        for (let i = 0; i < samples; i++) {
            const items = this.generator.filterByType(type, 1);
            const item = items[0];
            counts[item] = (counts[item] || 0) + 1;
        }
        
        // Calcular estatísticas
        const total = samples;
        const uniqueItems = Object.keys(counts).length;
        const distribution = Object.entries(counts)
            .map(([item, count]) => ({
                item,
                count,
                percentage: ((count / total) * 100).toFixed(2) + '%'
            }))
            .sort((a, b) => b.count - a.count);
        
        return {
            type,
            samples,
            uniqueItems,
            distribution: distribution.slice(0, 10) // Top 10
        };
    }
    
    // Teste de consistência entre classes
    classConsistencyTest() {
        const classes = Object.keys(EquipmentData.classEquipmentPreferences);
        const results = {};
        
        classes.forEach(className => {
            // Gerar 10 conjuntos para cada classe
            const sets = [];
            for (let i = 0; i < 10; i++) {
                sets.push(this.generator.generateForClass(className, 4));
            }
            
            // Analisar consistência
            const allItems = sets.flat();
            const uniqueItems = [...new Set(allItems.map(item => 
                typeof item === 'string' ? item.split('(')[0].trim() : item
            ))];
            
            results[className] = {
                totalItemsGenerated: allItems.length,
                uniqueItems: uniqueItems.length,
                consistencyScore: ((uniqueItems.length / allItems.length) * 100).toFixed(1) + '%',
                sampleItems: uniqueItems.slice(0, 5)
            };
        });
        
        return results;
    }
    
    // Teste de formatação
    formattingTest() {
        const testCases = [
            { type: 'weapon', base: 'Espada Longa' },
            { type: 'armor', base: 'Armadura de Placas' },
            { type: 'magic', base: 'Cajado Mágico' },
            { type: 'tool', base: 'Kit de Ladrão' }
        ];
        
        const results = testCases.map(testCase => {
            const formatted = this.generator.formatItem(testCase.base, testCase.type, true);
            return {
                ...testCase,
                formatted,
                lengthIncrease: formatted.length - testCase.base.length,
                hasDetails: formatted.includes('(') && formatted.includes(')')
            };
        });
        
        return results;
    }
    
    // Teste de inventário
    inventoryCompletenessTest() {
        const classes = this.getRandomClasses(5);
        const results = {};
        
        classes.forEach(className => {
            const inventory = this.generator.generateFullInventory(className);
            
            results[className] = {
                hasMainEquipment: inventory.mainEquipment.length > 0,
                hasBackpack: !!inventory.backpack,
                hasMoney: !!inventory.money,
                hasDescription: !!inventory.description,
                mainEquipmentCount: inventory.mainEquipment.length,
                backpackItemsCount: inventory.backpack?.items?.length || 0,
                inventoryValue: inventory.value,
                descriptionLength: inventory.description?.length || 0
            };
        });
        
        return results;
    }
    
    // Teste de edge cases
    edgeCaseTest() {
        const tests = [
            { desc: 'Classe inexistente', fn: () => this.generator.generateForClass('nonexistent', 3) },
            { desc: 'Quantidade zero', fn: () => this.generator.generateForClass('guerreiro', 0) },
            { desc: 'Quantidade negativa', fn: () => this.generator.generateForClass('guerreiro', -5) },
            { desc: 'Tipo inexistente', fn: () => this.generator.filterByType('nonexistent', 3) },
            { desc: 'Inventário sem opções', fn: () => this.generator.generateFullInventory('guerreiro', {}) }
        ];
        
        const results = tests.map(test => {
            try {
                const result = test.fn();
                return {
                    test: test.desc,
                    status: 'OK',
                    result: result
                };
            } catch (error) {
                return {
                    test: test.desc,
                    status: 'ERROR',
                    error: error.message
                };
            }
        });
        
        return results;
    }
    
    // Métodos auxiliares
    getRandomClasses(count) {
        const classes = Object.keys(EquipmentData.classEquipmentPreferences);
        const shuffled = [...classes].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
    
    // Executar todos os testes
    runAllTests() {
        console.group('🧪 Testes Avançados do Gerador de Equipamentos');
        
        console.group('1. Teste de Performance');
        console.log(this.performanceTest(1000));
        console.groupEnd();
        
        console.group('2. Teste de Distribuição (Armas)');
        console.table(this.distributionTest('weapon', 500).distribution);
        console.groupEnd();
        
        console.group('3. Teste de Consistência entre Classes');
        console.table(this.classConsistencyTest());
        console.groupEnd();
        
        console.group('4. Teste de Formatação');
        console.table(this.formattingTest());
        console.groupEnd();
        
        console.group('5. Teste de Completude de Inventário');
        console.table(this.inventoryCompletenessTest());
        console.groupEnd();
        
        console.group('6. Teste de Edge Cases');
        console.table(this.edgeCaseTest());
        console.groupEnd();
        
        console.groupEnd();
        
        return '✅ Todos os testes concluídos!';
    }
}

// Exportar para uso no console
if (typeof window !== 'undefined') {
    window.AdvancedEquipmentTester = AdvancedEquipmentTester;
    
    // Criar atalhos no console
    console.log(`
🎮 ATALHOS DE TESTE DISPONÍVEIS:
        
1. const tester = new AdvancedEquipmentTester()
2. tester.runAllTests()          // Executa todos os testes
3. tester.performanceTest(1000)  // Teste de performance
4. tester.distributionTest('weapon', 500) // Distribuição de itens
        
🧪 Para testar o gerador básico:
- const gen = new EquipmentGenerator(EquipmentData)
- gen.generateForClass('guerreiro', 5)
- gen.generateFullInventory('mago')
    `);
}