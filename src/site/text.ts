const J = '\u2060'

/** Keeps "într-o", "2026–2027", "nr. 2" and phone numbers on one line. */
export const noBreak = (s: string): string =>
  s
    .replace(/(\p{L}-)(?=\p{L})/gu, `$1${J}`)
    .replace(/(\d)–(?=\d)/g, `$1${J}–${J}`)
    .replace(/\b(nr|str)\. (?=[\p{L}\d])/giu, '$1.\u00a0')
    .replace(/\b(0\d{3}) (\d{3}) (\d{3})\b/g, '$1\u00a0$2\u00a0$3')

/** 1 an, 3 ani, 24 de ani */
export const years = (n: number) => (n === 1 ? '1 an' : `${n}${n % 100 >= 20 || n % 100 === 0 ? ' de' : ''} ani`)

export const ageRange = (min?: number, max?: number) =>
  min === undefined ? undefined : max ? `${min}–${max} de ani` : `de la ${years(min)}`
