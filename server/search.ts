/** Lower case without Vietnamese marks, so that "dao ham" finds "đạo hàm". */
export const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();

/** Single words plus neighbouring pairs: a pair such as "dao ham" says more than two loose syllables. */
export const terms = (s: string) => { const w = plain(s).match(/[a-z0-9]+/g) ?? []; return [...w, ...w.slice(1).map((x, i) => `${w[i]} ${x}`)]; };

/** BM25 ranking. Returns document numbers with their scores, best first. */
export function createIndex(docs: string[]) {
  const post = new Map<string, [number, number][]>(), sizes: number[] = [];
  docs.forEach((d, i) => {
    const all = terms(d), n = new Map<string, number>();
    for (const t of all) n.set(t, (n.get(t) ?? 0) + 1);
    for (const [t, k] of n) { const p = post.get(t); if (p) p.push([i, k]); else post.set(t, [[i, k]]); }
    sizes.push(all.length);
  });
  const mean = sizes.reduce((s, x) => s + x, 0) / Math.max(1, docs.length) || 1;
  return (query: string) => {
    const score = new Map<number, number>();
    for (const t of new Set(terms(query))) {
      const p = post.get(t); if (!p) continue;
      const idf = Math.log(1 + (docs.length - p.length + 0.5) / (p.length + 0.5));
      for (const [i, k] of p) score.set(i, (score.get(i) ?? 0) + (idf * k * 2.2) / (k + 1.2 * (0.25 + (0.75 * sizes[i]) / mean)));
    }
    return [...score].sort((x, y) => y[1] - x[1]);
  };
}
