/** Typed shortcuts over the JSON reader. Texts may use {{contact.onCall}}: the value comes from clinic.json. */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Clinic, Page } from '@/types'
import { data } from '.'

export const getClinic = cache(async () => (await data.findGlobal({ slug: 'clinic' })) as Clinic)

/** An unknown {{name}} fails the build. */
const fill = <T>(value: T, facts: unknown): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], facts)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/clinic.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, facts)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, facts)])) as T
  return value
}

export const getGlobal = async <T>(slug: string) => fill((await data.findGlobal({ slug })) as T, await getClinic())
export const getNav = () => getGlobal<Nav>('header')
export const getPages = cache(async () =>
  fill((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[], await getClinic()),
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)

/** The menu group a page belongs to, or nothing for a page with its own menu item. */
export const getGroup = async (slug: string) => {
  const { items } = await getNav()
  for (const item of items) {
    const links = (item.children ?? []) as Action[]
    if (links.some((l) => l.href === `/${slug}`)) return { label: item.label, links }
  }
}
type Action = { label: string; href: string }
