/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import { LANGS, type Firm, type Lang, type Page, type Strings } from '@/types'
import { data } from '.'

const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getFirm = cache(() => getGlobal<Firm>('firm'))
export const getStrings = cache((lang: Lang) => getGlobal<Strings>(lang))

export const getPages = cache(
  async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[],
)

/** The address of a page: /contact, /en, /en/contact. */
export const address = ({ lang, slug }: Pick<Page, 'lang' | 'slug'>) =>
  `/${[lang === 'ro' ? '' : lang, slug].filter(Boolean).join('/')}`

export const langOf = (path: string[] = []): Lang => LANGS.find((l) => l === path[0]) ?? 'ro'
export const getPage = async (path: string[] = []) => (await getPages()).find((p) => address(p) === `/${path.join('/')}`)
