/** Every address of the site and its pair in the other language. */
import { getGroups, getNews } from './content'
import { PATHS } from './strings'
import type { Article, Both, Group, Item, Lang } from './types'

export type Route = { path: Both } & (
  | { kind: 'home' | 'portfolio' | 'services' | 'about' | 'news' | 'contact' }
  | { kind: 'group'; group: Group }
  | { kind: 'item'; group: Group; item: Item }
  | { kind: 'article'; article: Article }
)

export const groupPath = (g: Group, l: Lang) => `${PATHS.portfolio[l]}/${g.slug[l]}`
export const itemPath = (g: Group, i: Item, l: Lang) => `${groupPath(g, l)}/${i.slug[l]}`
/** The articles exist in Romanian only. */
export const articlePath = (a: Article) => `${PATHS.news.ro}/${a.slug}`

export const getRoutes = async (): Promise<Route[]> => {
  const [groups, news] = await Promise.all([getGroups(), getNews()])
  const both = (f: (l: Lang) => string): Both => ({ ro: f('ro'), en: f('en') })
  return [
    ...(Object.keys(PATHS) as (keyof typeof PATHS)[]).map((kind) => ({ kind, path: PATHS[kind] })),
    ...groups.flatMap((group) => [
      { kind: 'group' as const, group, path: both((l) => groupPath(group, l)) },
      ...group.items.map((item) => ({ kind: 'item' as const, group, item, path: both((l) => itemPath(group, item, l)) })),
    ]),
    ...news.map((article) => ({ kind: 'article' as const, article, path: { ro: articlePath(article), en: PATHS.news.en } })),
  ]
}

/** Routes of one language as Next's [...slug] parameters, without the home page. */
export const params = async (l: Lang) =>
  (await getRoutes())
    .filter((r) => r.kind !== 'home' && !(l === 'en' && r.kind === 'article'))
    .map((r) => ({ slug: r.path[l].replace(/^\/(en\/)?/, '').split('/') }))

export const find = async (l: Lang, slug: string[]) => {
  const path = `${l === 'en' ? '/en' : ''}/${slug.map(decodeURIComponent).join('/')}`
  return (await getRoutes()).find((r) => r.path[l] === path && !(l === 'en' && r.kind === 'article'))
}
