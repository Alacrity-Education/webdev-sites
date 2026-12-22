import { en } from '@content/en'
import { hu } from '@content/hu'
import { ro } from '@content/ro'
import type { Pages } from '@content/types'

import { tidy } from './tidy'
import { hasPage, type Lang, type PageKey } from './routes'

const PAGES: Record<Lang, Pages> = tidy({ hu, ro, en })

/** English names of the pages that only exist in Romanian and Hungarian. */
const ELSEWHERE: Pages = Object.fromEntries(
  ([['entrance', 'Entrance door locks'], ['interior', 'Internal door locks'], ['shutters', 'Shutter hardware']] as const)
    .map(([key, name]) => [key, { ...PAGES.ro[key]!, name: `${name} (in Romanian)` }]),
)

/** One product page. For English it falls back to the Romanian text with an English name. */
export const product = (key: PageKey, lang: Lang) => (hasPage(key, lang) ? PAGES[lang][key] : ELSEWHERE[key])!
