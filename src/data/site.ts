/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Contact, Head, Machine, Page } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getMachines = async (brand?: Machine['brand']) =>
  (await all<Machine>('machines')).filter((m) => !brand || m.brand === brand).sort((a, b) => a.id - b.id)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 4 })) as T
export const getContact = () => getGlobal<Contact>('contact')
export const getHeads = async () => (await getGlobal<{ items: Head[] }>('heads')).items

export const machineHref = (m: Machine) => `/produse/${m.brand}/${m.slug}`
export const spec = (m: { specs: { label: string; value: string }[] }, label: string) =>
  m.specs.find((s) => s.label === label)?.value
