const JOINER = '\u2060'
const NBSP = '\u00a0'

/** Fields that are addresses, not text. */
const SKIP = new Set(['href', 'url', 'source', 'src', 'image', 'variants', 'sizes', 'id'])

/**
 * Browsers may end a line after any hyphen or dash, which leaves "într-" on one
 * line and "un" on the next. A word joiner after it keeps the pair together.
 * Takes a string, or a block's props with every text in them.
 */
export const noBreak = <T>(value: T): T => {
  if (typeof value === 'string')
    return value
      .replace(/(\p{L}|\d)([-–])(?=\p{L}|\d)/gu, `$1$2${JOINER}`)
      .replace(/\b(nr\.|ora|clasa|prof\.|dr\.) (?=\S)/g, `$1${NBSP}`)
      // "a IV-a", "a doua": the article stays with its number.
      .replace(/(^|\s)a (?=[IVX]+-)/g, `$1a${NBSP}`)
      .replace(/\b(0\d{3}) (\d{3}) (\d{3})\b/g, `$1${NBSP}$2${NBSP}$3`) as T
  if (Array.isArray(value)) return value.map(noBreak) as T
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, SKIP.has(k) ? v : noBreak(v)]),
    ) as T
  return value
}
