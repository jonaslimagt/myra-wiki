// Sorteios. Tudo passa por createRandom(rng), para que os testes possam usar um rng fixo.

export function createRandom(rng = Math.random) {
  const int = (min, max) => min + Math.floor(rng() * (max - min + 1));

  const pick = (list) => (list && list.length ? list[Math.floor(rng() * list.length)] : null);

  const shuffle = (list) => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const sample = (list, count) => shuffle(list || []).slice(0, Math.max(0, count));

  const key = (obj) => pick(Object.keys(obj || {}));

  const chance = (probability) => rng() < probability;

  // entries: lista de itens; weightOf(item) devolve o peso (padrão 1).
  const weighted = (entries, weightOf = () => 1) => {
    const total = entries.reduce((sum, entry) => sum + weightOf(entry), 0);
    if (total <= 0) return null;
    let roll = rng() * total;
    for (const entry of entries) {
      roll -= weightOf(entry);
      if (roll < 0) return entry;
    }
    return entries[entries.length - 1];
  };

  // Sorteia `count` itens diferentes, respeitando pesos.
  const weightedSample = (entries, count, weightOf = () => 1) => {
    const pool = [...entries];
    const chosen = [];
    while (chosen.length < count && pool.length) {
      const entry = weighted(pool, weightOf);
      chosen.push(entry);
      pool.splice(pool.indexOf(entry), 1);
    }
    return chosen;
  };

  const id = (length = 8) => {
    let out = '';
    while (out.length < length) out += Math.floor(rng() * 36).toString(36);
    return out;
  };

  return { rng, int, pick, shuffle, sample, key, chance, weighted, weightedSample, id };
}

export const random = createRandom();
