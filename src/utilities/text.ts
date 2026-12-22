/** Browsers break "într-o" and "nr. 2" where they should not; a word joiner or a fixed space keeps such pairs together. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(\d)–(?=\d)/g, '$1⁠–⁠')
    .replace(/\b(nr\.|no\.|ISO) (?=\d)/g, '$1 ')
    .replace(/ (?=c\.c\.)/g, '\u00a0')
    .replace(/(\d) (?=(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|January|February|March|April|May|June|July|August|September|October|November|December)\b)/g, '$1 ')
