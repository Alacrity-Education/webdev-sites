import type { Lang } from '@/types'

/** Romanian page and its English counterpart. */
export const PAIRS: [string, string][] = [
  ['/', '/en'],
  ['/despre-noi', '/en/about-us'],
  ['/constructii', '/en/construction'],
  ['/contact', '/en/contact-us'],
]

/** The same page in both languages; the home pages if there is no pair. */
export const pairOf = (path: string): Record<Lang, string> => {
  const [ro, en] = PAIRS.find((p) => p.includes(path)) ?? PAIRS[0]!
  return { ro, en }
}
