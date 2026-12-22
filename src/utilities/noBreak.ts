const JOINER = '\u2060'

/** Fields that are addresses, not text. */
const SKIP = new Set(['href', 'url', 'source', 'image', 'images'])

/**
 * Browsers may end a line after any hyphen or dash, which leaves "site-" on one
 * line and "ul" on the next. A word joiner after it keeps the pair together.
 * Phone numbers written with spaces are kept whole as well.
 * Takes a string, or a block's props with every text in them.
 */
export const noBreak = <T>(value: T): T => {
  if (typeof value === 'string')
    return value
      .replace(/\b(site-)(?=ul)/gi, `$1${JOINER}`)
      .replace(/\b(foto-)(?=video)/gi, `$1${JOINER}`)
      .replace(/(\d{4}–)(?=\d{4})/g, `$1${JOINER}`)
      .replace(/\bnr\. (?=\d)/g, 'nr.\u00a0')
      // Phone numbers: no-break spaces.
      .replace(/\b(0\d{3}) (\d{3}) (\d{3})\b/g, '$1\u00a0$2\u00a0$3') as T
  if (Array.isArray(value)) return value.map(noBreak) as T
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, SKIP.has(k) ? v : noBreak(v)]),
    ) as T
  return value
}
