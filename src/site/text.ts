const J = '\u2060'

/** Keeps "într-o", "2026–2027", "nr. 2", "50 de lei" and phone numbers on one line. */
export const noBreak = (s: string): string =>
  s
    .replace(/(\p{L}-)(?=\p{L})/gu, `$1${J}`)
    .replace(/(\d)–(?=\d)/g, `$1${J}–${J}`)
    .replace(/\b(nr|str|jud)\. (?=[\p{L}\d])/giu, '$1.\u00a0')
    .replace(/(\d) (de lei|lei)/g, (_, d: string, l: string) => `${d}\u00a0${l.replace(' ', '\u00a0')}`)
    .replace(/\b(0\d{3}) (\d{3}) (\d{3})\b/g, '$1\u00a0$2\u00a0$3')

/** 1 an, 3 ani, 24 de ani */
export const years = (n: number) => (n === 1 ? '1 an' : `${n}${n % 100 >= 20 || n % 100 === 0 ? ' de' : ''} ani`)

/** 1300 → 1.300 lei */
export const lei = (n: number) => `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')}\u00a0lei`

/** "Arte vizuale" → "arte-vizuale" */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[ăâ]/g, 'a')
    .replace(/î/g, 'i')
    .replace(/[șş]/g, 's')
    .replace(/[țţ]/g, 't')
    .replace(/[^a-z0-9]+/g, '-')

export const ROMAN = ['I', 'II', 'III', 'IV', 'V']
