import { data } from '@/data'

/** A record in content/media/. `variants` only for copies kept in public/images. */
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
/** `date` is YYYY-MM-DD and `time` HH:MM, in Romanian time. */
export type Session = { date: string; time: string }
export type Show = {
  id: number
  slug: string
  title: string
  by?: string
  age: string
  min: number
  max?: number
  /** Part of "Studioul de teatru pentru tineret". */
  studio?: boolean
  duration?: string
  premiere?: string
  award?: string
  credits: [string, string][]
  cast?: string[]
  text?: string[]
  quote?: string[]
  quoteBy?: string
  /** The quote is in verse: keep its lines. */
  verse?: boolean
  sessions?: Session[]
  poster?: Photo
  source: string
}

export const getShows = async (): Promise<Show[]> => {
  const { docs } = await data.find({ collection: 'shows', limit: 0, sort: 'slug' })
  return (docs as unknown as Show[]).sort((a, b) => a.title.localeCompare(b.title, 'ro'))
}
export const getPhoto = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
