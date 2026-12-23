/** Typed shortcuts over the JSON reader. A link to a page or section that does not exist stops the build. */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Page, Pharmacy } from '@/types'
import { data } from '.'

export const getPharmacy = cache(async () => (await data.findGlobal({ slug: 'pharmacy' })) as Pharmacy)

/** Every address inside the site that a value mentions: `href` fields and [links](/address) in texts. */
const hrefs = (value: unknown): string[] => {
  if (typeof value === 'string') return [...value.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]!)
  if (!value || typeof value !== 'object') return []
  return Object.entries(value).flatMap(([k, v]) => (k === 'href' && typeof v === 'string' && v.startsWith('/') ? [v] : hrefs(v)))
}

export const getPages = cache(async () => {
  const pages = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const addresses = new Set(
    pages.flatMap((p) => {
      const at = p.slug === 'home' ? '/' : `/${p.slug}`
      return [at, ...p.layout.filter((b) => b.id).map((b) => `${at}#${b.id}`)]
    }),
  )
  for (const href of [...hrefs(pages), ...hrefs(await data.findGlobal({ slug: 'header' }))])
    if (!addresses.has(href)) throw new Error(`content: no page or section at ${href}`)
  return pages
})
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getNav = cache(async () => (await data.findGlobal({ slug: 'header' })) as Nav)
export const getFooter = async () => (await data.findGlobal({ slug: 'footer' })) as { notice: string }
