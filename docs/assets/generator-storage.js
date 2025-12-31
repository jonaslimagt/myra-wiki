/**
 * Storage handling for Myra T20 Generator
 */

class GeneratorStorage {
    constructor() {
        this.storageKey = 'myraCharacterGenerator';
        this.historyKey = 'myraCharacterHistory';
        this.recentKey = 'myraCharacterRecent';
    }
    
    /**
     * Save generator state
     */
    saveState(state) {
        try {
            const data = {
                history: state.history,
                locks: state.locks,
                lockedValues: state.lockedValues,
                savedAt: new Date().toISOString()
            };
            localStorage.setItem(this.storageKey, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error saving state:', e);
            return false;
        }
    }
    
    /**
     * Load generator state
     */
    loadState() {
        try {
            const data = localStorage.getItem(this.storageKey);
            if (!data) return null;
            
            const parsed = JSON.parse(data);
            
            // Validate data structure
            if (!parsed.history || !parsed.locks || !parsed.lockedValues) {
                return null;
            }
            
            return parsed;
        } catch (e) {
            console.error('Error loading state:', e);
            return null;
        }
    }
    
    /**
     * Save recent characters
     */
    saveRecent(characters) {
        try {
            localStorage.setItem(this.recentKey, JSON.stringify(characters));
            return true;
        } catch (e) {
            console.error('Error saving recent:', e);
            return false;
        }
    }
    
    /**
     * Get recent characters
     */
    getRecent() {
        try {
            const data = localStorage.getItem(this.recentKey);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error getting recent:', e);
            return [];
        }
    }
    
    /**
     * Export data
     */
    exportData() {
        try {
            const state = this.loadState();
            const recent = this.getRecent();
            
            const data = {
                state: state,
                recent: recent,
                exportedAt: new Date().toISOString()
            };
            
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `myra-generator-backup-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            return true;
        } catch (e) {
            console.error('Error exporting data:', e);
            return false;
        }
    }
    
    /**
     * Import data
     */
    importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            
            if (data.state) {
                localStorage.setItem(this.storageKey, JSON.stringify(data.state));
            }
            
            if (data.recent) {
                localStorage.setItem(this.recentKey, JSON.stringify(data.recent));
            }
            
            return true;
        } catch (e) {
            console.error('Error importing data:', e);
            return false;
        }
    }
    
    /**
     * Clear all data
     */
    clearAll() {
        try {
            localStorage.removeItem(this.storageKey);
            localStorage.removeItem(this.historyKey);
            localStorage.removeItem(this.recentKey);
            return true;
        } catch (e) {
            console.error('Error clearing data:', e);
            return false;
        }
    }
}