import { data } from '@/data'

export type Photo = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  sizes: { small?: { url: string; width: number; height: number } }
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  start: string
  end: string
  time?: string
  place: string
  entry?: string | null
  kind?: string | null
  intro: string
  body: string[]
  program?: [string, string, string][]
  poster?: Photo
  source: string
}
export type AgendaItem = { title: string; start: string; end: string; by?: string; href?: string }

export const photo = async (id: number | string) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
/** Newest first. */
export const events = async () =>
  (await data.find({ collection: 'events', limit: 0, sort: '-end' })).docs as unknown as EventDoc[]
export const agenda = async () =>
  (await data.findGlobal({ slug: 'agenda' })) as unknown as { year: number; items: AgendaItem[] }
