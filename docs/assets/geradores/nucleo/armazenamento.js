// Guarda dados no navegador (localStorage) sem quebrar se ele estiver indisponível.

export function createStore(key, fallback) {
  return {
    load() {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : structuredClone(fallback);
      } catch (error) {
        console.warn(`Não foi possível ler ${key}:`, error);
        return structuredClone(fallback);
      }
    },
    save(value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.warn(`Não foi possível salvar ${key}:`, error);
      }
    },
    clear() {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.warn(`Não foi possível limpar ${key}:`, error);
      }
    }
  };
}

export function createHistory(key, limit = 20) {
  const store = createStore(key, []);
  return {
    list: () => store.load(),
    add(entry) {
      const entries = [entry, ...store.load()].slice(0, limit);
      store.save(entries);
      return entries;
    },
    remove(index) {
      const entries = store.load();
      entries.splice(index, 1);
      store.save(entries);
      return entries;
    },
    clear: () => store.clear()
  };
}
