/** Lower case, without diacritics, so "rugina" finds "rugină". */
export const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()

/** The different words of a text, for the search. */
export const wordsOf = (s: string) => [...new Set(plain(s).match(/[\p{L}\p{N}]{3,}/gu))].join(' ')
