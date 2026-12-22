import { data } from '@/data'

export type Photo = {
  id: number
  alt: string
  caption?: string
  url: string
  width: number
  height: number
  variants?: { url: string; width: number; height: number }[]
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  start: string
  end: string
  time: string
  place: string
  /** Which parts of the Centre organise it. */
  by: string[]
  entry: string | null
  intro: string
  /** [name, role] */
  cast: [string, string][]
  works: string[]
  poster?: Photo
  tickets?: string
  source: string
}
export type Card = Pick<EventDoc, 'slug' | 'title' | 'start' | 'time' | 'place' | 'by' | 'poster'>
export type Doc = { label: string; href: string }

export const photo = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
/** Newest first. */
export const events = async () =>
  (await data.find({ collection: 'events', limit: 0, sort: '-start' }))
    .docs as unknown as EventDoc[]
/** What the event lists need, so the whole text is not sent to the browser. */
export const cards = async (): Promise<Card[]> =>
  (await events()).map(({ slug, title, start, time, place, by, poster }) => ({
    slug,
    title,
    start,
    time,
    place,
    by,
    poster,
  }))
export const documents = async () =>
  (await data.findGlobal({ slug: 'documents' })) as unknown as Record<
    'organizare' | 'organizareArhiva' | 'buget' | 'etica' | 'achizitii',
    Doc[]
  >
