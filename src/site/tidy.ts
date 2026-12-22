/** Keeps "19 mm", "mm-es" and "Euro-Elzett" on one line, everywhere in the page texts. */
const tie = (s: string) => s.replace(/(\d) (?=(mm|kg|kulcs|év|ani|chei)\b)/g, '$1\u00a0').replace(/(mm|kg|Elzett)-(?=[a-z])/g, '$1-\u2060').replace(/([±×]) (?=\d)/g, '$1\u00a0').replace(/Euro-(?=Elzett)/g, 'Euro-\u2060')
export const tidy = <T,>(v: T): T =>
  (typeof v === 'string' ? tie(v) : Array.isArray(v) ? v.map(tidy) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)])) : v) as T
