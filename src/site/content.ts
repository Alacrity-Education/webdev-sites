import { data } from '@/data'

export type Photo = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  sizes?: { small?: { url: string; width: number; height: number } }
  variants?: { url: string; width: number; height: number }[]
  focus?: string
}
export type EventDoc = {
  id: number
  slug: string
  /** Its own page, when it is not /evenimente/<slug>. */
  href?: string
  title: string
  start: string
  end: string
  time?: string
  place: string
  entry?: string | null
  /** How to buy tickets, and what to say about them once the event is over. */
  tickets?: { before: string; after: string }
  intro: string
  /** Rows of the fact list: who, or what happens each day. */
  people?: [string, string][]
  body: string[]
  poster?: Photo
  /** What the institution still has to announce. */
  todo?: string
  source: string
  sourceLabel?: string
}

export const photo = async (id: number | string) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
/** Newest first. */
export const events = async () =>
  (await data.find({ collection: 'events', limit: 0, sort: '-end' })).docs as unknown as EventDoc[]
