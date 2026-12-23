import type { Lang } from '@/types'

/** Romanian page and its English counterpart. */
export const PAIRS: [string, string][] = [
  ['/', '/en'],
  ['/despre-noi', '/en/about-us'],
  ['/exploatare-forestiera', '/en/forestry'],
  ['/agregate', '/en/aggregates'],
  ['/betoane', '/en/concrete'],
  ['/drumuri-poduri', '/en/roads-bridges'],
  ['/transport-utilaje', '/en/transport-rental'],
  ['/turism', '/en/tourism'],
  ['/contact', '/en/contact'],
]

/** The same page in both languages; the home pages if there is no pair. */
export const pairOf = (path: string): Record<Lang, string> => {
  const [ro, en] = PAIRS.find((p) => p.includes(path)) ?? PAIRS[0]!
  return { ro, en }
}
