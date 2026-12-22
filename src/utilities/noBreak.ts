const JOINER = '⁠'
const NBSP = ' '

/** Fields that are addresses, not text. */
const SKIP = new Set(['href', 'url', 'source', 'image', 'images'])

/**
 * Keeps together what a browser may split at the end of a line: "site-ul", "2026–2027",
 * "8:00–16:00", "nr. 16", "2500 de lei" and phone numbers written with spaces.
 * Takes a string, or a block's props with every text in them.
 */
export const noBreak = <T>(value: T): T => {
  if (typeof value === 'string')
    return value
      .replace(/\b(site-)(?=ul)/gi, `$1${JOINER}`)
      .replace(/\b(într-)(?=o|un)/gi, `$1${JOINER}`)
      .replace(/(\d–)(?=\d)/g, `$1${JOINER}`)
      .replace(/\b(IX–)(?=XII)/g, `$1${JOINER}`)
      .replace(/(confirmă-)(?=le)/gi, `$1${JOINER}`)
      .replace(/\bnr\. (?=\d)/g, `nr.${NBSP}`)
      .replace(/(\d) de lei\b/g, `$1${NBSP}de${NBSP}lei`)
      .replace(/(\d) (?=(ani|săptămâni)\b)/g, `$1${NBSP}`)
      .replace(/(\d) de (?=săptămâni)/g, `$1${NBSP}de${NBSP}`)
      .replace(/\b(0\d{3}) (\d{3}) (\d{3})\b/g, `$1${NBSP}$2${NBSP}$3`) as T
  if (Array.isArray(value)) return value.map(noBreak) as T
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, SKIP.has(k) ? v : noBreak(v)]),
    ) as T
  return value
}

/** Lets the longest word of the site break where its parts meet, for headings on narrow phones. */
export const softBreak = (text: string) =>
  text.replace(/(balneo)(fizio)(kineto)(terapie)/gi, '$1­$2­$3­$4')
