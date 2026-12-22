import { data } from '@/data'

/** A record in content/media/. `variants` are smaller sizes of the same picture. */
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
export type Kind = 'adulti' | 'copii'
/** `date` is YYYY-MM-DD, times are HH:MM in Romanian time. A missing fact was not published. */
export type Session = {
  date: string
  time?: string
  until?: string
  hall?: string
  soldOut?: boolean
  /** Marked as cancelled in the theatre's events calendar. */
  cancelled?: boolean
  premiere?: boolean
  price?: string
  note?: string
}
export type Show = {
  id: number
  order: number
  slug: string
  title: string
  kind: Kind
  by: string
  director?: string
  premiere: string
  /** Only when the theatre states it. */
  duration?: string
  /** Length of the slot in the theatre's calendar, not a confirmed duration. */
  slot?: string
  /** Who it is for, in the theatre's words. No show has an age rating. */
  audience?: string
  free?: boolean
  /** Played in schools. */
  school?: boolean
  text: string[]
  cast?: string
  credits: [string, string][]
  sessions: Session[]
  ticket?: string
  video?: string
  poster: Photo
  gallery: Photo[]
  photoCredit?: string
  source: string
}
type Event = { id: number; slug: string; title: string; href: string; sessions: Session[] }
export type Performance = Session & { title: string; href: string; by?: string; kind: Kind | 'eveniment'; free?: boolean }

/** Keeps "într-o" and "de-a" on one line: browsers break after the hyphen. */
export const keep = (s: string) => s.replace(/(\p{L})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
export const plain = (s: string) => s.replaceAll('\u2060', '')

export const getShows = async (): Promise<Show[]> => {
  const { docs } = await data.find({ collection: 'shows', limit: 0 })
  return (docs as unknown as Show[])
    .map((s) => ({ ...s, title: keep(s.title), by: keep(s.by), text: s.text.map(keep) }))
    .sort((a, b) => a.order - b.order)
}

/** Every published date of the season, oldest first. */
export const getProgramme = async (): Promise<Performance[]> => {
  const shows = (await getShows()).flatMap(({ slug, title, by, kind, free, sessions }) =>
    sessions.map((s) => ({ ...s, title, by, kind, free, href: `/spectacole/${slug}` })),
  )
  const { docs } = await data.find({ collection: 'events', limit: 0 })
  const events = (docs as unknown as Event[]).flatMap(({ title, href, sessions }) =>
    sessions.map((s) => ({ ...s, title, href, kind: 'eveniment' as const })),
  )
  return [...shows, ...events].sort((a, b) =>
    (a.date + (a.time ?? '')).localeCompare(b.date + (b.time ?? '')),
  )
}
export const getPhoto = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
export const getPhotos = (ids: number[]) => Promise.all(ids.map(getPhoto))
