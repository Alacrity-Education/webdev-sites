/**
 * Typed shortcuts over the JSON reader. {{contact.phone}} in a text is replaced from globals/company.json;
 * an unknown name, or a link to a page or #section that does not exist, stops the build.
 */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Company, Page } from '@/types'
import { data } from '.'

type Dict = Record<string, unknown>

export const getCompany = cache(async () => (await data.findGlobal({ slug: 'company' })) as Company)

/** Applies `f` to every string of a value, with the name of its field. */
const strings = <T>(value: T, f: (s: string, field: string) => string, field = ''): T => {
  if (typeof value === 'string') return f(value, field) as T
  if (Array.isArray(value)) return value.map((v) => strings(v, f, field)) as T
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, strings(v, f, k)])) as T
  return value
}

const fill = <T>(value: T, facts: Company): T =>
  strings(value, (s) =>
    s.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], facts)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/company.json`)
      return found
    }),
  )

const getSite = cache(async () => {
  const raw = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const pages = fill(raw, await getCompany())
  const addresses = new Set<string>()
  for (const p of pages) {
    const href = p.slug === 'home' ? '/' : `/${p.slug}`
    addresses.add(href)
    for (const b of p.layout) if (b.id) addresses.add(`${href}#${b.id}`)
  }
  return { pages, addresses }
})

const check = async <T>(value: T, where: string) => {
  const { addresses } = await getSite()
  const ok = (href: string) => {
    if (/^\/(?!\/)/.test(href) && !/\.\w+$/.test(href) && !addresses.has(href))
      throw new Error(`content/${where}: nothing at "${href}"`)
  }
  return strings(value, (s, field) => {
    if (field === 'href') ok(s)
    for (const m of s.matchAll(/\]\(([^)\s]+)\)/g)) ok(m[1]!)
    return s
  })
}

export const getGlobal = cache(async (slug: string) => check(fill(await data.findGlobal({ slug }), await getCompany()), `globals/${slug}`)) as <T>(
  slug: string,
) => Promise<T>
export const getNav = () => getGlobal<Nav>('header')
export const getPages = cache(async () => check((await getSite()).pages, 'pages'))
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
