import { data } from '@/data'
import type { Kind, Lang, Two } from './i18n'

export type Photo = {
  id: number
  alt: string
  altHu: string
  url: string
  width: number
  height: number
  sizes: { small?: { url: string; width: number; height: number } }
}
export type Session = { at: string; end?: string; note?: Two }
export type CultureEvent = {
  id: number
  slug: string
  title: Two
  sub?: Two
  kind: Kind
  /** Languages the event is played in. */
  lang: Lang[]
  venue: string
  by: Two
  sessions: Session[]
  /** Replaces the list of sessions for long programmes. */
  when?: Two
  /** Short dates for the card of a programme lasting several days. */
  span?: Two
  status?: 'anulat' | 'amanat'
  price?: Two
  duration?: number
  age?: Two
  subtitles?: Two
  lead: Two
  body: { ro: string[]; hu: string[] }
  tickets?: Two
  credits?: [Two, string][]
  published: string
}

/** Newest first. One file per event in content/events/. */
export const getEvents = async (): Promise<CultureEvent[]> => {
  const { docs } = await data.find({ collection: 'events', limit: 0, sort: 'id' })
  return (docs as unknown as CultureEvent[]).sort((a, b) =>
    b.sessions[0]!.at.localeCompare(a.sessions[0]!.at),
  )
}
export const getPhoto = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo

/** When an event counts as over: its end, or three hours after its last start. */
export const endsAt = (e: Pick<CultureEvent, 'sessions'>): number => {
  const last = e.sessions[e.sessions.length - 1]!
  return last.end ? Date.parse(last.end) : Date.parse(last.at) + 3 * 3600_000
}

/**
 * The centre's own photographs of a venue. Several per venue, so neighbouring
 * events do not look the same. Venues without a photograph get the date block.
 */
const VENUE_PHOTOS: Record<string, number[]> = {
  teatru: [2, 3, 6, 4],
  deak: [9, 8, 10],
  centru: [9, 8, 10],
}
export const venuePhoto = async (e: Pick<CultureEvent, 'id' | 'venue'>): Promise<Photo | null> => {
  const ids = VENUE_PHOTOS[e.venue]
  return ids ? getPhoto(ids[e.id % ids.length]!) : null
}
