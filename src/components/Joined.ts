/** Browsers break "într-o" and "27-28 noiembrie" after the hyphen; a word joiner keeps short pairs and ranges together, with their unit. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,4}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(\p{N})-(?=\p{N})/gu, '$1-⁠')
    .replace(/\b(nr\.|SW) (?=\p{N})/gu, '$1 ')
    .replace(/(?<!\p{L})(la|și) (?=\p{N}{1,2}:\p{N}{2})/gu, '$1 ')
    .replace(/(\p{N}) (?=(?:or[eă]|zile|ani?|mai|ianuarie|februarie|martie|aprilie|iunie|septembrie|octombrie|noiembrie|decembrie)(?!\p{L}))/gu, '$1 ')
