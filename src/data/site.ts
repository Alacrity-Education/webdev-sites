/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Item, Page, Section } from '@/types'
import { data } from '.'

export const getPage = async (slug: string) =>
  (await data.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1 })).docs[0] as unknown as Page
export const getCatalog = async () => (await data.find({ collection: 'catalog', sort: 'id', limit: 0 })).docs as unknown as Category[]
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

const lower = (s: string) => (/^(pH|[A-Z]{2}|(Ceramus|Pipetus|Akku|Solarus|Swab))/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1))
export const itemsOf = (s: Section): Item[] =>
  s.items.map((i) => {
    const name = typeof i === 'string' ? i : i.name
    if (!s.prefix) return { name, ask: name }
    // "Hârtie de filtru pentru…" reads on; "Porțelan: capsule" needs the colon.
    return { name, ask: `${s.prefix}${/^(Din|Pentru|Cu|Ceramus|Pipetus|Akku|Solarus|Monocanal|Multicanal)\b/.test(name) ? '' : ':'} ${lower(name)}` }
  })
