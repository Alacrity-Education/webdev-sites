/** Lower case, without diacritics: "Glicozilată" and "glicozilata" match. */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Browsers break "într-o" and "168 A" where they should not; a word joiner or a fixed space keeps such pairs together. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(\d)–(?=\d)/g, '$1⁠–⁠')
    .replace(/\b(nr\.|no\.|LM) (?=\d)/g, '$1 ')
    .replace(/(\d) (?=A\b|(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|January|February|March|April|May|June|July|August|September|October|November|December)\b)/g, '$1 ')
