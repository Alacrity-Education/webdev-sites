import { data } from '@/data'

/** A photo linked from the official website. `small` is a lighter size of the same file. */
export type Photo = {
  url: string
  width: number
  height: number
  alt: string
  focus?: string
  small?: { url: string; width: number; height: number }
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  start: string
  end: string
  time?: string
  place: string
  kind: string
  entry?: string
  intro: string
  body: string[]
  program?: [string, string][]
  poster?: Photo
  source: string
  /** Also listed on the education page. */
  edu?: boolean
}
export type Item = { title: string; sub: string; href: string; photo: Photo | null; pdf?: string }
export type Church = { sat: string; comuna: string | null; an: string; text: string; href: string; photo: Photo | null }

/** Keeps "Cluj-Napoca" on one line (word joiner after the hyphen). Addresses are lower case, so they stay as they are. */
const joined = <T,>(v: T): T => JSON.parse(JSON.stringify(v).replaceAll('Cluj-Napoca', 'Cluj-\u2060Napoca')) as T

/** Newest first. */
export const events = async () =>
  joined((await data.find({ collection: 'events', limit: 0, sort: '-end' })).docs as unknown as EventDoc[])
const global = async <T>(slug: string) => joined((await data.findGlobal({ slug })) as unknown as T)

export const publications = () =>
  global<{ carti: Item[]; periodice: Item[]; audio: Item[]; video: Item[] }>('editura')
export const churches = async () => (await global<{ items: Church[] }>('biserici')).items
export const photos = () =>
  global<Record<'calna' | 'paniceni' | 'orchestra' | 'braul' | 'tezaure' | 'zacali' | 'fde' | 'vernisaj', Photo>>('poze')
