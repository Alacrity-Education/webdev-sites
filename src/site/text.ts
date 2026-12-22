const J = '\u2060'

/** Keeps "într-o", "2026–2027", "nr. 50" and phone numbers on one line. */
export const noBreak = (s: string): string =>
  s
    .replace(/(\p{L}-)(?=\p{L})/gu, `$1${J}`)
    .replace(/(\d)–(?=\d)/g, `$1${J}–${J}`)
    .replace(/\b(nr|str|prof)\. (?=[\p{L}\d])/giu, '$1.\u00a0')
    .replace(/(\d) (?=(lei|ani|ore)\b)/g, '$1\u00a0')
    .replace(/\b(0\d{3}) (\d{3}) (\d{3})\b/g, '$1\u00a0$2\u00a0$3')

export const feeText = (fee?: number) =>
  fee === undefined ? 'de completat' : fee === 0 ? 'fără taxă' : `${fee} lei`

const MONTHS = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
export const formatDate = (ymd: string) => {
  const [y, m, d] = ymd.split('-').map(Number)
  return `${d}\u00a0${MONTHS[m! - 1]} ${y}`
}

export const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
