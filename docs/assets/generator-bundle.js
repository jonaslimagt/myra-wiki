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
}

console.log('✅ GeneratorUtils loaded');

// ================ generator-data.js ================
console.log('🗃️ Loading CharacterData...');

const CharacterData = {
    version: '4.0',
    author: 'Jonas "Saint Lemon" Lima',

    races: {
        'anão': {
            id: 'anão',
            name: 'Anão',
            description: 'Um Anão',
            hasSubtype: false,
            subtypes: []
        },
        'animorfo': {
            id: 'animorfo',
            name: 'Animorfo',
            description: 'Um Animorfo',
            hasSubtype: true,
            subtypes: [
                'Adaro [Tubarão]',
                'Anatino [Pato]',
                'Alarim [Canguru]',
                'Anuro [Sapo]',
                'Cerato [Rinoceronte]',
                'Elefantino [Loxodonte]',
                'Felinato [Gato]',
                'Gnoll [Hiena]',
                'Leporim [Coelho]',
                'Lupino [Lobo]',
                'Kaiman [Crocodilo]',
                'Kappa [Tartaruga]',
                'Minotauro [Touro]',
                'Naga [Serpente]',
                'Panterino [Leão]',
                'Rapinante [Raposa]',
                'Sauriano [Lagarto]',
                'Silurim [Peixe]',
                'Topolino [Camundongo]',
                'Ursino [Urso]',
                'Vanara [Macaco]',
                'Vulpino [Raposa]'
            ]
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
            ]
        },
        'humano': {
            id: 'humano',
            name: 'Humano',
            description: 'Um Humano',
            hasSubtype: false,
            subtypes: []
        },
        'kobold': {
            id: 'kobold',
            name: 'Kobold',
            description: 'Um Kobold',
            hasSubtype: false,
            subtypes: []
        },
        'meio-elfo': {
            id: 'meio-elfo',
            name: 'Meio-Elfo',
            description: 'Um Meio-Elfo',
            hasSubtype: false,
            subtypes: []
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

    attributes: ['Força', 'Destreza', 'Constituição', 'Inteligência', 'Sabedoria', 'Carisma'],

    complications: [
        'ter um Alter-Ego', 'estar Apaixonado', 'ser Assombrado', 'ser Azarado',
        'ser Cabeça Quente', 'ser Chato', 'ser Cleptomaníaco', 'ser Covarde',
        'ser Distraído', 'ter Dupla Personalidade', 'estar Endividado', 'ter uma Fobia',
        'ser Hedonista', 'ser Hiperfocado', 'ser Honesto demais', 'ser Impulsivo',
        'ser Inculto', 'ser Mentiroso', 'ser Paranoico', 'ter um Rival'
    ]
};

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
    render(data, state) {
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
                    <div class="controls-grid">
                        ${this.getControlsHTML(data)}
                    </div>
                </div>
                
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
                
                <div class="generator-output">
                    <div class="output-header">
                        <h2>🎭 Personagem Gerado</h2>
                        <div class="locks-display" id="locks-display"></div>
                    </div>
                    <div class="output-content" id="output-content">
                        <p class="placeholder">Clique em "Gerar Personagem" para começar!</p>
                    </div>
                </div>
            </div>
        `;
    }

    getControlsHTML(data) {
        return `
            <div class="control-group">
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
            
            <div class="control-group">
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
            
            <div class="control-group">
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
            
            <div class="control-group">
                <h3>🎯 Foco de Atributo</h3>
                <div class="control-row">
                    <select id="focus-select" class="form-select">
                        <option value="random">🎲 Aleatório</option>
                        ${data.attributes.map(attr =>
            `<option value="${attr}">${attr.charAt(0).toUpperCase() + attr.slice(1)}</option>`
        ).join('')}
                    </select>
                    <button class="lock-btn" data-field="focus" title="Travar/Desbloquear foco">🔓</button>
                </div>
            </div>
            
            <div class="control-group">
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
        return `
            <div class="character-card">
                <div class="character-card-header">
                    <h3>${character.race.name}${character.race.subtype ? ` ${character.race.subtype}` : ''}</h3>
                    <span class="character-class">${character.class.name}${character.class.archetype ? ` • ${character.class.archetype}` : ''}</span>
                </div>
                
                <div class="character-card-body">
                    <div class="character-field">
                        <span class="field-label">🎭 Origem:</span>
                        <span class="field-value">${character.origin}</span>
                    </div>
                    
                    <div class="character-field">
                        <span class="field-label">🎯 Foco Principal:</span>
                        <span class="field-value">${character.focus}</span>
                    </div>
                    
                    <div class="character-field">
                        <span class="field-label">⚠️ Complicação:</span>
                        <span class="field-value">${character.complication}</span>
                    </div>
                    
                    <div class="character-field">
                        <span class="field-label">🎒 Equipamento:</span>
                        <span class="field-value">${Array.isArray(character.equipment) ? character.equipment.join(', ') : character.equipment}</span>
                    </div>
                </div>
                
                <div class="character-card-footer">
                    <div class="character-description">
                        <strong>📝 Descrição:</strong>
                        <p>${character.description}</p>
                    </div>
                    
                    <div class="character-actions">
                        <button onclick="navigator.clipboard.writeText('${character.description.replace(/'/g, "\\'")}')" 
                                class="btn btn-small">
                            📋 Copiar
                        </button>
                        <small class="character-id">ID: ${character.id}</small>
                    </div>
                </div>
            </div>
        `;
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
        this.ui = new GeneratorUI();
        this.storage = new GeneratorStorage();
        this.utils = new GeneratorUtils();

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
                archetype: false
            },
            lockedValues: {},
            config: {
                version: '4.0',
                author: 'Jonas "Saint Lemon" Lima'
            }
        };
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

            // Initialize dropdowns
            setTimeout(() => {
                // Initialize archetype dropdown for the current class
                const classSelect = document.getElementById('class-select');
                if (classSelect) {
                    this.handleClassChange(classSelect.value);
                }

                // Apply any locked values
                this.applyLockedValues();

                this.toggleControls();
            }, 100);

            console.log('✅ Generator initialized successfully');
        } else {
            console.log('ℹ️ No generator container found on this page');
        }
    }

    setupEventListeners() {
        // Generate button
        document.addEventListener('click', (e) => {
            if (e.target.matches('#generate-btn, .generate-btn')) {
                e.preventDefault();
                this.generate();
            }

            // Lock buttons
            if (e.target.matches('.lock-btn')) {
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
        });

        // Dropdown change handlers
        document.addEventListener('change', (e) => {
            if (e.target.id === 'race-select') {
                this.handleRaceChange(e.target.value);
            }
            if (e.target.id === 'class-select') {
                this.handleClassChange(e.target.value);
            }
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
                    const lockBtn = document.querySelector(`.lock-btn[data-field="${field}"]`);
                    if (lockBtn) {
                        lockBtn.textContent = '🔒';
                    }
                }
            }
        });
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

    generate() {
        console.log('✨ Generating new character...');

        // Get the selected/generated values
        const race = this.getSelectedValue('race');
        const charClass = this.getSelectedValue('class');
        const origin = this.getSelectedValue('origin');
        const focus = this.getSelectedValue('focus');
        const complication = this.getSelectedValue('complication');

        console.log('Selected values:', { race, charClass, origin, focus, complication });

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

        // Handle archetype
        let archetype = null;
        const archetypeSelect = document.getElementById('archetype-select');

        if (archetypeSelect) {
            const archetypeValue = archetypeSelect.value;
            console.log('Archetype select value:', archetypeValue);

            if (this.state.locks.archetype && this.state.lockedValues.archetype) {
                archetype = this.state.lockedValues.archetype;
            } else if (archetypeValue === 'random') {
                // Get random archetype for the selected class
                const classData = this.data.classes[charClass];
                if (classData && classData.archetypes && classData.archetypes.length > 0) {
                    archetype = this.utils.getRandomItem(classData.archetypes);
                }
            } else {
                archetype = archetypeValue;
            }
        }

        console.log('Archetype selected:', archetype);

        // Generate character object
        const character = this.generateCharacter(race, subtype, charClass, archetype, origin, focus, complication);

        // Update state
        this.state.currentCharacter = character;

        // Display character
        this.ui.displayCharacter(character);

        // Save state
        this.saveState();
    }

    generateCharacter(race, subtype, charClass, archetype, origin, focus, complication) {
        const raceData = this.data.races[race];
        const classData = this.data.classes[charClass];

        // Handle subtype (same as before)
        let finalSubtype = null;
        if (raceData.hasSubtype && raceData.subtypes && raceData.subtypes.length > 0) {
            if (subtype && subtype !== 'random') {
                finalSubtype = subtype;
            } else {
                finalSubtype = this.utils.getRandomItem(raceData.subtypes);
            }
        } else {
            finalSubtype = null;
        }

        // Handle archetype - ALWAYS get one since all classes have archetypes
        let finalArchetype = null;
        if (classData && classData.archetypes && classData.archetypes.length > 0) {
            if (archetype && archetype !== 'random') {
                finalArchetype = archetype;
            } else {
                finalArchetype = this.utils.getRandomItem(classData.archetypes);
            }
        }

        // Generate description
        let description = raceData.description;
        if (finalSubtype) {
            description += ` ${finalSubtype}`;
        }
        description += `, ${classData.name}`;
        if (finalArchetype) {
            description += ` ${finalArchetype}`;
        }
        description += `, origem ${origin}, focado no atributo de ${focus}. Tem como complicação ${complication}.`;

        // Generate equipment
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
            focus: focus,
            complication: complication,
            equipment: equipment,
            description: description
        };
    }

    getSelectedValue(field) {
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
            case 'class':
                return this.utils.getRandomKey(this.data.classes);
            case 'origin':
                return this.utils.getRandomItem(this.data.origins);
            case 'focus':
                return this.utils.getRandomItem(this.data.attributes);
            case 'complication':
                return this.utils.getRandomItem(this.data.complications);
            case 'subtype':
                const race = this.getSelectedValue('race');
                const raceData = this.data.races[race];
                if (raceData && raceData.hasSubtype && raceData.subtypes && raceData.subtypes.length > 0) {
                    return this.utils.getRandomItem(raceData.subtypes);
                }
                return null;
            case 'archetype':
                // ALWAYS return an archetype since all classes have them
                const charClass = this.getSelectedValue('class');
                const classData = this.data.classes[charClass];
                if (classData && classData.archetypes && classData.archetypes.length > 0) {
                    return this.utils.getRandomItem(classData.archetypes);
                }
                return null;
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

        if (archetypeSelect && classData && classData.archetypes) {
            console.log('Populating archetypes for:', classData.name, classData.archetypes);
            
            archetypeSelect.innerHTML = `
                <option value="random">🎲 Aleatório</option>
                ${classData.archetypes.map(archetype =>
                    `<option value="${archetype}">${archetype}</option>`
                ).join('')}
            `;

            // Check if we have a locked archetype for this class
            if (this.state.locks.archetype && this.state.lockedValues.archetype) {
                const lockedArchetype = this.state.lockedValues.archetype;
                
                // Check if the locked archetype exists in the new class's archetypes
                if (classData.archetypes.includes(lockedArchetype)) {
                    archetypeSelect.value = lockedArchetype;
                    archetypeSelect.disabled = true;
                    archetypeSelect.classList.add('locked');
                    
                    // Update lock button
                    const lockBtn = document.querySelector('[data-field="archetype"]');
                    if (lockBtn) {
                        lockBtn.textContent = '🔒';
                    }
                } else {
                    // Archetype not valid for this class, unlock it
                    this.state.locks.archetype = false;
                    delete this.state.lockedValues.archetype;
                    archetypeSelect.disabled = false;
                    archetypeSelect.classList.remove('locked');
                    
                    // Update lock button
                    const lockBtn = document.querySelector('[data-field="archetype"]');
                    if (lockBtn) {
                        lockBtn.textContent = '🔓';
                    }
                }
            }
        } else {
            console.warn('Archetype select not found or class data missing');
        }
    }

    toggleLock(field) {
        const select = document.getElementById(`${field}-select`);
        if (!select) return;

        if (this.state.locks[field]) {
            // Unlock
            this.state.locks[field] = false;
            delete this.state.lockedValues[field];
            select.disabled = false;
            select.classList.remove('locked');
        } else {
            // Lock
            this.state.locks[field] = true;
            this.state.lockedValues[field] = select.value;
            select.disabled = true;
            select.classList.add('locked');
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
                    <p><strong>Foco:</strong> ${char.focus}</p>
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

        this.state.currentCharacter = character;
        this.ui.displayCharacter(character);

        // Update form values
        document.getElementById('race-select').value = character.race.id;
        document.getElementById('class-select').value = character.class.id;
        document.getElementById('origin-select').value = character.origin;
        document.getElementById('focus-select').value = character.focus;
        document.getElementById('complication-select').value = character.complication;

        // Handle race subtypes
        this.handleRaceChange(character.race.id);
        if (character.race.subtype) {
            document.getElementById('subtype-select').value = character.race.subtype;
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
                archetype: false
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