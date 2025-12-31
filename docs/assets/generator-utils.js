/**
 * Utility functions for Myra T20 Generator
 */

class GeneratorUtils {
    /**
     * Generate a unique ID
     */
    generateId(length = 8) {
        return Math.random().toString(36).substr(2, length);
    }
    
    /**
     * Get random item from array
     */
    getRandomItem(array) {
        if (!array || array.length === 0) return null;
        return array[Math.floor(Math.random() * array.length)];
    }
    
    /**
     * Get multiple random items from array
     */
    getRandomItems(array, count) {
        if (!array || array.length === 0 || count <= 0) return [];
        
        const shuffled = [...array].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(count, array.length));
    }
    
    /**
     * Get random key from object
     */
    getRandomKey(obj) {
        const keys = Object.keys(obj);
        if (keys.length === 0) return null;
        return keys[Math.floor(Math.random() * keys.length)];
    }
    
    /**
     * Format text (capitalize first letter)
     */
    capitalize(text) {
        if (!text) return '';
        return text.charAt(0).toUpperCase() + text.slice(1);
    }
    
    /**
     * Slugify text for IDs
     */
    slugify(text) {
        return text
            .toString()
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^\w\-]+/g, '')
            .replace(/\-\-+/g, '-')
            .replace(/^-+/, '')
            .replace(/-+$/, '');
    }
    
    /**
     * Deep clone an object
     */
    deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }
    
    /**
     * Debounce function
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    /**
     * Get wiki link for an item
     */
    getWikiLink(type, id) {
        const baseUrl = window.location.origin + window.location.pathname.split('/').slice(0, -1).join('/');
        
        const paths = {
            'race': '../ancestralidades/',
            'class': '../classes/',
            'origin': '../origens/'
        };
        
        return baseUrl + (paths[type] || '') + id;
    }
}