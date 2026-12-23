/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import type { Company, County, Lang, Page, Plot } from '@/types'
import { data } from '.'

type Menu = { items: MenuItem[]; cta: MenuLink; other: MenuLink; notice: string }

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as Company

/** Counties in the order of the company's own list. */
export const COUNTIES: County[] = ['Cluj', 'Bihor', 'Arad', 'Ilfov']
export const getPlots = () => all<Plot>('plots')
export const plotUrl = (p: Plot) => `/terenuri/${p.slug}`

/** The menu; the group with `"plots": true` gets the plots of content/plots under their counties. */
export const getHeader = async (lang: Lang = 'ro') => {
  const menu = ((await data.findGlobal({ slug: 'header' })) as Record<Lang, Menu>)[lang]
  const plots = await getPlots()
  const items = menu.items.map(({ plots: fill, ...item }: MenuItem & { plots?: boolean }) =>
    fill
      ? {
          ...item,
          children: [
            ...(item.children ?? []),
            ...COUNTIES.map((c) => ({
              label: `Județul ${c}`,
              children: plots.filter((p) => p.county === c).map((p) => ({ label: p.name, href: plotUrl(p) })),
            })),
          ],
        }
      : item,
  )
  return { ...menu, items }
}
