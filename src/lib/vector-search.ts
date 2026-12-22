/** A small vector search: TF-IDF vectors compared by cosine similarity. */

export interface SearchDocument {
  id: string;
  /** Each field's words count `weight` times. */
  fields: { text: string; weight: number }[];
}

export interface SearchResult {
  id: string;
  /** Cosine similarity, from 0 (nothing in common) to 1. */
  score: number;
}

type Vector = Map<string, number>;

const STOP_WORDS = new Set(
  "a an and are as at be by can do does for from has have how i in into is it its me my of on one or s show that the their them this to use used was what when where which who with you your work worked built build project projects".split(" "),
);

const stem = (word: string) => {
  const base = word.replace(/(ations|ation|ating|ated|ates|ate|ings|ing|ies|ed|es|s|e|y)$/, "");
  return base.length >= 3 ? base : word;
};

export const tokenize = (text: string) =>
  (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !STOP_WORDS.has(w)).map(stem);

const normalize = (vector: Vector): Vector => {
  const length = Math.hypot(...vector.values());
  return length ? new Map([...vector].map(([term, value]) => [term, value / length])) : vector;
};

export const createIndex = (documents: SearchDocument[]) => {
  const counts = documents.map(({ fields }) => {
    const terms: Vector = new Map();
    for (const { text, weight } of fields) {
      for (const term of tokenize(text)) terms.set(term, (terms.get(term) ?? 0) + weight);
    }
    return terms;
  });
  const idf = (term: string) => {
    const matches = counts.filter((terms) => terms.has(term)).length;
    return matches ? Math.log(1 + documents.length / matches) : 0;
  };
  const embed = (terms: Vector) =>
    normalize(new Map([...terms].map(([term, count]) => [term, (1 + Math.log(count)) * idf(term)])));
  const vectors = counts.map(embed);

  return (query: string): SearchResult[] => {
    const terms: Vector = new Map();
    for (const term of tokenize(query)) terms.set(term, (terms.get(term) ?? 0) + 1);
    const queryVector = embed(terms);
    return documents
      .map(({ id }, i) => {
        let score = 0;
        for (const [term, value] of queryVector) score += value * (vectors[i].get(term) ?? 0);
        return { id, score };
      })
      .sort((a, b) => b.score - a.score);
  };
};
