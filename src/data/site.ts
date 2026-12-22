/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Clinic, Group, Page, Service } from '@/types'
import { data } from '.'

export const getClinic = cache(async () => (await data.findGlobal({ slug: 'clinic' })) as Clinic)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

export const getPages = cache(
  async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[],
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)

export const getServices = cache(async () => {
  const about = await getGlobal<{ groups: Omit<Group, 'services'>[] }>('services')
  const all = (await data.find({ collection: 'services', sort: 'id', limit: 0 })).docs as unknown as Service[]
  const known = about.groups.map((g) => g.slug)
  for (const s of all) if (!known.includes(s.group)) throw new Error(`content/services: "${s.slug}" has an unknown group`)
  return { groups: about.groups.map((g): Group => ({ ...g, services: all.filter((s) => s.group === g.slug) })) }
})

export const serviceHref = (s: Service) => `/${s.group}/${s.slug}`

/** The menu. `"services": true` in header.json becomes the dropdown with every group and treatment. */
export const getNav = cache(async () => {
  const [nav, { groups }] = await Promise.all([
    getGlobal<{ items: (MenuItem & { services?: boolean })[]; cta?: MenuLink }>('header'),
    getServices(),
  ])
  const items = nav.items.map(({ services, ...item }): MenuItem =>
    services
      ? {
          ...item,
          children: [
            { label: 'Toate serviciile', href: '/servicii' },
            ...groups.map((g) => ({
              label: g.name,
              children: g.services.map((s) => ({ label: s.title, href: serviceHref(s) })),
            })),
          ],
        }
      : item,
  )
  return { ...nav, items }
})
