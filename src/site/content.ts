import { data } from '@/data'

/** A record in content/media/. `variants` only for copies kept in public/images. */
export type Photo = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** The part that must survive a crop, as CSS object-position. */
  focus?: string
  variants?: { url: string; width: number; height: number }[]
}
export type Hall = 'mare' | 'studio'
export type Kind = 'teatru' | 'revista' | 'copii'
/** `date` is YYYY-MM-DD and `time` HH:MM, in Romanian time. */
export type Session = { date: string; time: string; hall: Hall; price: string }
export type Show = {
  id: number
  slug: string
  title: string
  kind: Kind
  by?: string
  /** Youngest age admitted; 0 means "fără limită de vârstă"; missing when not published. */
  age?: number
  duration?: string
  premiere?: string
  credits: [string, string][]
  cast: [string | null, string][]
  text: string[]
  /** The official page has more text. */
  more?: boolean
  ticket?: string
  sessions?: Session[]
  poster?: Photo
  photo?: Photo
  source: string
}
export type Performance = Session &
  Pick<Show, 'slug' | 'title' | 'by' | 'kind' | 'age' | 'duration' | 'ticket' | 'photo'>

export const getShows = async (): Promise<Show[]> => {
  const { docs } = await data.find({ collection: 'shows', limit: 0, sort: 'slug' })
  return (docs as unknown as Show[]).sort((a, b) => a.title.localeCompare(b.title, 'ro'))
}
/** Every performance on sale, in order. */
export const getProgramme = async (): Promise<Performance[]> =>
  (await getShows())
    .flatMap(({ slug, title, by, kind, age, duration, ticket, photo, sessions }) =>
      (sessions ?? []).map((s) => ({ ...s, slug, title, by, kind, age, duration, ticket, photo })),
    )
    .sort((a, b) => (a.date + a.time + a.hall).localeCompare(b.date + b.time + b.hall))
export const getPhoto = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
