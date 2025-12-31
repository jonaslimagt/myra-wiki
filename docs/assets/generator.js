/**
 * Myra T20 Character Generator
 * Compatible with MkDocs + Material Wiki
 * @author Jonas "Saint Lemon" Lima
 * @version 4.0
 */

// Main generator controller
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
                subtype: false
            },
            lockedValues: {},
            config: {
                version: '4.0',
                author: 'Jonas "Saint Lemon" Lima',
                compatMode: 'myra-wiki'
            }
        };
    }
    
    /**
     * Initialize the generator
     */
    init() {
        console.log('🧬 Initializing Myra T20 Character Generator v' + this.state.config.version);
        
        // Load saved state
        const savedState = this.storage.loadState();
        if (savedState) {
            this.state.history = savedState.history || [];
            this.state.locks = savedState.locks || this.state.locks;
            this.state.lockedValues = savedState.lockedValues || {};
        }
        
        // Render the generator UI
        this.ui.render(this.data, this.state);
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Update history display
        this.updateHistoryDisplay();
        
        // Check for URL parameters
        this.checkUrlParameters();
    }
    
    /**
     * Set up event listeners
     */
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
            
            // Load from history
            if (e.target.matches('.load-history-btn')) {
                const index = parseInt(e.target.dataset.index);
                this.loadFromHistory(index);
            }
        });
        
        // Race change handler
        document.addEventListener('change', (e) => {
            if (e.target.id === 'race-select') {
                this.handleRaceChange(e.target.value);
            }
            
            // Update locked values if field is locked
            if (e.target.id && this.state.locks[e.target.id.replace('-select', '')]) {
                this.state.lockedValues[e.target.id.replace('-select', '')] = e.target.value;
                this.saveState();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                this.generate();
            }
            
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                this.saveCurrent();
            }
        });
    }
    
    /**
     * Generate a new character
     */
    generate() {
        console.log('✨ Generating new character...');
        
        const race = this.getSelectedValue('race');
        const subtype = this.getSelectedValue('subtype');
        const charClass = this.getSelectedValue('class');
        const origin = this.getSelectedValue('origin');
        const focus = this.getSelectedValue('focus');
        const complication = this.getSelectedValue('complication');
        
        // Generate character object
        const character = this.generateCharacter(race, subtype, charClass, origin, focus, complication);
        
        // Update state
        this.state.currentCharacter = character;
        
        // Display character
        this.ui.displayCharacter(character);
        
        // Update locks display
        this.ui.updateLocksDisplay(this.state.locks, this.state.lockedValues, this.data);
        
        // Save state
        this.saveState();
        
        // Update URL
        this.updateUrl(character);
        
        // Add to recent characters
        this.addToRecent(character);
    }
    
    /**
     * Generate a character object
     */
    generateCharacter(race, subtype, charClass, origin, focus, complication) {
        const raceData = this.data.races[race];
        const classData = this.data.classes[charClass];
        const originData = this.data.origins.find(o => o.id === origin) || { name: origin };
        
        // Generate description in the style of Perchance
        const description = this.generateDescription(raceData, subtype, classData, originData, focus, complication);
        
        // Generate equipment
        const equipment = this.generateEquipment(classData);
        
        // Generate attributes
        const attributes = this.generateAttributes(focus);
        
        return {
            id: this.utils.generateId(),
            timestamp: new Date().toISOString(),
            race: {
                id: race,
                name: raceData.name,
                subtype: subtype
            },
            class: {
                id: charClass,
                name: classData.name
            },
            origin: originData.name,
            focus: focus,
            complication: complication,
            equipment: equipment,
            attributes: attributes,
            description: description,
            output: this.formatOutput(description, equipment, attributes)
        };
    }
    
    /**
     * Generate description in Perchance style
     */
    generateDescription(raceData, subtype, classData, originData, focus, complication) {
        let description = '';
        
        // Race part
        if (subtype && raceData.hasSubtype) {
            description = `${raceData.description} ${subtype}`;
        } else {
            description = raceData.description;
        }
        
        // Origin part
        description += `, origem ${originData.name}`;
        
        // Class part
        description += `, ${classData.name.toLowerCase()}`;
        
        // Focus part
        description += `, focado no atributo de ${focus}`;
        
        // Complication part
        description += `. Tem como complicação ${complication}`;
        
        return description;
    }
    
    /**
     * Generate equipment based on class
     */
    generateEquipment(classData) {
        if (classData.equipment && classData.equipment.length > 0) {
            return this.utils.getRandomItems(classData.equipment, 2);
        }
        return ['equipamento básico'];
    }
    
    /**
     * Generate attributes based on focus
     */
    generateAttributes(focus) {
        const attributes = [...this.data.attributes];
        const mainAttr = attributes.find(a => a === focus);
        const otherAttrs = attributes.filter(a => a !== focus);
        
        return {
            primary: mainAttr,
            secondary: this.utils.getRandomItems(otherAttrs, 2)
        };
    }
    
    /**
     * Format final output
     */
    formatOutput(description, equipment, attributes) {
        return `${description}. Equipado com ${equipment.join(', ')}.`;
    }
    
    /**
     * Get selected value for a field (respects locks)
     */
    getSelectedValue(field) {
        const select = document.getElementById(`${field}-select`);
        if (!select) return null;
        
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
    
    /**
     * Get random value for a field
     */
    getRandomValue(field) {
        switch(field) {
            case 'race':
                return this.utils.getRandomKey(this.data.races);
            case 'class':
                return this.utils.getRandomKey(this.data.classes);
            case 'origin':
                return this.utils.getRandomItem(this.data.origins).id;
            case 'focus':
                return this.utils.getRandomItem(this.data.attributes);
            case 'complication':
                return this.utils.getRandomItem(this.data.complications);
            case 'subtype':
                const race = this.getSelectedValue('race');
                const raceData = this.data.races[race];
                if (raceData && raceData.subtypes) {
                    return this.utils.getRandomItem(raceData.subtypes);
                }
                return null;
            default:
                return null;
        }
    }
    
    /**
     * Handle race change (show/hide subtypes)
     */
    handleRaceChange(raceId) {
        const raceData = this.data.races[raceId];
        const subtypeContainer = document.getElementById('subtype-container');
        const subtypeSelect = document.getElementById('subtype-select');
        
        if (raceData && raceData.hasSubtype && raceData.subtypes) {
            // Show subtype selector
            subtypeContainer.style.display = 'block';
            
            // Populate subtypes
            subtypeSelect.innerHTML = `
                <option value="random">🎲 Aleatório</option>
                ${raceData.subtypes.map(subtype => 
                    `<option value="${subtype}">${subtype}</option>`
                ).join('')}
            `;
            
            // Add lock button if not present
            if (!document.querySelector('.lock-btn[data-field="subtype"]')) {
                const lockBtn = document.createElement('button');
                lockBtn.className = 'lock-btn';
                lockBtn.dataset.field = 'subtype';
                lockBtn.innerHTML = '🔓';
                lockBtn.title = 'Travar/Desbloquear subtipo';
                subtypeContainer.appendChild(lockBtn);
            }
        } else {
            // Hide subtype selector
            subtypeContainer.style.display = 'none';
        }
    }
    
    /**
     * Toggle lock for a field
     */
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
        
        // Update UI
        this.ui.updateLocksDisplay(this.state.locks, this.state.lockedValues, this.data);
        
        // Save state
        this.saveState();
    }
    
    /**
     * Save current character to history
     */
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
    
    /**
     * Load character from history
     */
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
    
    /**
     * Update history display
     */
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
                    <strong>${char.race.name}${char.race.subtype ? ` (${char.race.subtype})` : ''}</strong>
                    <span class="history-class">${char.class.name}</span>
                </div>
                <div class="history-card-body">
                    <p><strong>Origem:</strong> ${char.origin}</p>
                    <p><strong>Foco:</strong> ${char.focus}</p>
                    <p><strong>Complicação:</strong> ${char.complication}</p>
                </div>
                <div class="history-card-footer">
                    <button class="load-history-btn" data-index="${index}">Carregar</button>
                    <small>${new Date(char.timestamp).toLocaleDateString()}</small>
                </div>
            </div>
        `).join('');
    }
    
    /**
     * Add character to recent list
     */
    addToRecent(character) {
        const recent = this.storage.getRecent() || [];
        recent.unshift(character);
        
        // Keep only last 5 recent
        if (recent.length > 5) {
            recent.pop();
        }
        
        this.storage.saveRecent(recent);
    }
    
    /**
     * Save current state
     */
    saveState() {
        this.storage.saveState({
            history: this.state.history,
            locks: this.state.locks,
            lockedValues: this.state.lockedValues
        });
    }
    
    /**
     * Clear all data
     */
    clearAll() {
        if (confirm('Tem certeza que deseja limpar todos os dados? Isso removerá o histórico e os bloqueios.')) {
            this.state.history = [];
            this.state.locks = {
                race: false,
                class: false,
                origin: false,
                focus: false,
                complication: false,
                subtype: false
            };
            this.state.lockedValues = {};
            
            this.storage.clearAll();
            this.updateHistoryDisplay();
            this.ui.updateLocksDisplay(this.state.locks, this.state.lockedValues, this.data);
            
            this.ui.showMessage('Todos os dados foram limpos!', 'success');
        }
    }
    
    /**
     * Update URL with character parameters
     */
    updateUrl(character) {
        const params = new URLSearchParams();
        params.set('race', character.race.id);
        params.set('class', character.class.id);
        params.set('origin', character.origin);
        params.set('focus', character.focus);
        params.set('complication', character.complication);
        
        if (character.race.subtype) {
            params.set('subtype', character.race.subtype);
        }
        
        const newUrl = `${window.location.pathname}?${params.toString()}`;
        window.history.pushState({}, '', newUrl);
    }
    
    /**
     * Check for URL parameters
     */
    checkUrlParameters() {
        const params = new URLSearchParams(window.location.search);
        
        if (params.has('race')) {
            const race = params.get('race');
            if (this.data.races[race]) {
                document.getElementById('race-select').value = race;
                this.handleRaceChange(race);
                
                if (params.has('subtype')) {
                    document.getElementById('subtype-select').value = params.get('subtype');
                }
                
                if (params.has('class')) {
                    document.getElementById('class-select').value = params.get('class');
                }
                
                if (params.has('origin')) {
                    document.getElementById('origin-select').value = params.get('origin');
                }
                
                if (params.has('focus')) {
                    document.getElementById('focus-select').value = params.get('focus');
                }
                
                if (params.has('complication')) {
                    document.getElementById('complication-select').value = params.get('complication');
                }
                
                // Generate with these parameters
                setTimeout(() => this.generate(), 100);
            }
        }
    }
}

// Initialize generator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on a generator page
    if (document.getElementById('character-generator')) {
        const generator = new CharacterGenerator();
        window.myraGenerator = generator; // Make available globally
        generator.init();
    }
});