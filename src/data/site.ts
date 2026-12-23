/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { SERVICES, word } from '@/i18n'
import type { Lang, Page, Service, ServiceGroup } from '@/types'
import { data } from '.'

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getServices = () => getGlobal<{ groups: ServiceGroup[]; items: Service[] }>('services')

/** The pages in content/pages, and one page per service made from content/globals/services.json. */
export const getPages = async (): Promise<Page[]> => {
  const pages = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const { items } = await getServices()
  const made = items.flatMap((s, i) =>
    (['ro', 'en'] as Lang[]).map((lang, j): Page => ({
      id: 1000 + i * 2 + j,
      slug: s.slug[lang],
      lang,
      alt: `/${s.slug[lang === 'ro' ? 'en' : 'ro']}`,
      title: s.title[lang],
      hero: { title: s.title[lang], lead: s.lead[lang], up: { label: word(lang, 'services'), href: SERVICES[lang] } },
      layout: [{ blockType: 'service', service: s.key }],
      meta: { description: s.lead[lang] },
    })),
  )
  return [...pages, ...made]
}
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
