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

/** Keeps "Cluj-Napoca", "într-o" or "a VII-a" on one line (word joiner after the hyphen). Web addresses stay as they are. */
const joined = <T,>(v: T): T =>
  JSON.parse(JSON.stringify(v), (key, x) =>
    typeof x === 'string' && !['url', 'href', 'pdf', 'source', 'slug'].includes(key)
      ? x.replace(/Cluj-Napoca|(?<!\p{L})\p{L}{1,2}-\p{L}+|[\p{L}\d]+-\p{L}{1,3}(?!\p{L})/gu, (w) => w.replace('-', '-\u2060'))
      : x,
  ) as T

/** Newest first. */
export const events = async () =>
  joined((await data.find({ collection: 'events', limit: 0, sort: '-end' })).docs as unknown as EventDoc[])
const global = async <T>(slug: string) => joined((await data.findGlobal({ slug })) as unknown as T)

export const publications = () =>
  global<{ carti: Item[]; periodice: Item[]; audio: Item[]; video: Item[] }>('editura')
export const churches = async () => (await global<{ items: Church[] }>('biserici')).items
export const photos = () =>
  global<Record<'calna' | 'paniceni' | 'orchestra' | 'braul' | 'tezaure' | 'zacali' | 'fde' | 'vernisaj', Photo>>('poze')
