/** Typed shortcuts over the JSON reader. A link to a page or section that does not exist fails the build. */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Clinic, Doctor, Doctors, Lab, Page, Specialty } from '@/types'
import { data } from '.'

export const getGlobal = cache(async <T>(slug: string) => (await data.findGlobal({ slug, depth: 4 })) as T)
export const getClinic = () => getGlobal<Clinic>('clinic')
export const getDoctors = () => getGlobal<Doctors>('doctors')
export const getSpecialties = async () => (await getGlobal<{ items: Specialty[] }>('specialties')).items
export const getLab = () => getGlobal<Lab>('lab')

export const doctorHref = (d: Doctor) => (d.page ? `/medici/${d.id}` : `/medici#${d.id}`)
export const specialtyHref = (s: Specialty) =>
  s.id === 'laborator' ? '/laborator' : s.page ? `/specialitati-medicale/${s.id}` : `/specialitati-medicale#${s.id}`

/** The doctors of a specialty, in its order. */
export const doctorsOf = async (s: Specialty) => {
  const { items } = await getDoctors()
  return s.doctors.map((id) => {
    const d = items.find((x) => x.id === id)
    if (!d) throw new Error(`content/globals/specialties.json: no doctor "${id}"`)
    return d
  })
}

const loadPages = cache(async () => {
  const pages = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const [doctors, specialties, lab] = await Promise.all([getDoctors(), getSpecialties(), getLab()])
  const sections: Record<string, string[]> = {
    doctors: doctors.items.map((d) => d.id),
    prices: specialties.filter((s) => s.prices).map((s) => s.id),
    specialties: specialties.map((s) => s.id),
    tests: lab.groups.map((g) => g.id),
  }
  const known = new Set<string>()
  for (const p of pages) {
    const href = p.slug === 'home' ? '/' : `/${p.slug}`
    known.add(href)
    for (const b of p.layout) for (const id of [b.id, ...(b.of ? [] : (sections[b.blockType] ?? []))]) if (id) known.add(`${href}#${id}`)
  }
  const walk = (value: unknown, where: string): void => {
    if (typeof value === 'string') {
      for (const m of value.matchAll(/(?:^|\]\()(\/[\w/#-]*)(?=$|\))/g)) if (!known.has(m[1]!)) throw new Error(`content/${where}: no page or section ${m[1]}`)
    } else if (value && typeof value === 'object') Object.values(value).forEach((v) => walk(v, where))
  }
  pages.forEach((p) => walk(p, `pages/${p.slug}`))
  walk(await getGlobal('header'), 'globals/header')
  return pages
})

export const getNav = () => getGlobal<Nav>('header')
export const getPages = loadPages
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
