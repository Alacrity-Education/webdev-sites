import { data } from '@/data'

/** A record in content/media/. `variants` are smaller sizes of the same photo. */
export type Photo = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Shown whole on this colour in cards, for posters wider than the card. */
  bg?: string
  /** The part that must survive a crop, as CSS object-position. */
  focus?: string
  variants?: { url: string; width: number; height: number }[]
}
export type English = { title: string; by?: string[]; text?: string[]; textBy?: string; source: string }
export type Show = {
  id: number
  slug: string
  title: string
  by?: string[]
  /** Recommended age. `max` only where the theatre gives one. */
  min: number
  max?: number
  minutes?: number
  /** YYYY-MM-DD, or YYYY-MM when only the month is known. */
  premiere?: string
  credits: [string, string][]
  crew: [string, string][]
  cast?: string[]
  /** A paragraph with line breaks is a verse. */
  text?: string[]
  textBy?: string
  awards?: string[]
  note?: string
  /** Facts taken from the English page because the Romanian one lacks them. */
  fromEnglish?: string
  place?: 'interior' | 'exterior'
  poster: Photo
  photos?: Photo[]
  /** 0 is the newest, then the order of the official repertoire. */
  order: number
  en?: English
  source: string
}
/** `date` is YYYY-MM-DD and `time` HH:MM, in Romanian time. */
export type Event = {
  date: string
  time: string
  title: string
  show?: string
  note?: string
  place?: string
  url: string
}

export const getShows = async (): Promise<Show[]> => {
  const { docs } = await data.find({ collection: 'shows', limit: 0, sort: 'order' })
  return docs as unknown as Show[]
}
export const getPhoto = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
export const getProgram = async () =>
  (await data.findGlobal({ slug: 'program' })) as unknown as { checked: string; events: Event[] }
