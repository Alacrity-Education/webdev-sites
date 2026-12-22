import { data } from '@/data'

type File = { url: string; width: number; height: number }
export type Photo = File & {
  id: number
  alt: string
  focus: string
  source: string
  /** Only for pictures resized for this site. The others are linked from the official website. */
  variants?: File[]
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  /** Slug of the festival page that describes this event, if there is one. */
  festival: string | null
  start: string
  end: string
  time?: string
  /** Start time of the last item, when it differs from `time`. */
  last?: string
  place: string
  entry?: string
  intro: string
  body: string[]
  program?: [string, string, string][]
  pic: Photo
  gallery: Photo[]
  docs: { label: string; href: string }[]
  more?: [string, string]
  source: string
}

export const photo = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
/** Newest first. */
export const events = async () =>
  (await data.find({ collection: 'events', limit: 0, sort: '-start' }))
    .docs as unknown as EventDoc[]
