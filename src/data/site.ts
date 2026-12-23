/** Typed shortcuts over the JSON reader. Texts may use {{contact.phone}}: the value comes from clinic.json. */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Clinic, Page, People, Service } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

export const getClinic = cache(async (): Promise<Clinic> => {
  const clinic = (await data.findGlobal({ slug: 'clinic' })) as Clinic
  return { ...clinic, contact: { ...clinic.contact, tel: tel(clinic.contact.phone).slice(4) } as Clinic['contact'] }
})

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

export const getStaff = cache(() => getGlobal<People>('people'))
/** The people with these ids, in this order. An unknown id fails the build. */
export const getPeople = async (ids: string[] = []) => {
  const { people } = await getStaff()
  return ids.map((id) => {
    const person = people.find((p) => p.id === id)
    if (!person) throw new Error(`content: no person "${id}" in globals/people.json`)
    return person
  })
}
export const getServices = async () => (await getGlobal<{ items: Service[] }>('services')).items
