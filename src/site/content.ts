import { data } from '@/data'
import { keep, LANGS, type Lang, type Tr } from './i18n'

export type Photo = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number; height: number }[]
}
/** A file in content/shows/. `archive` marks the past productions. */
export type Show = {
  id: number
  slug: string
  archive: boolean
  title: Tr
  by: Tr
  premiere: string[]
  minutes?: number
  noBreak?: boolean
  age?: number
  genre?: string
  season?: string
  credits: [string, string][]
  cast: string[]
  /** Romanian always; the others where the theatre published a translation. */
  text: { ro: string[] } & Partial<Record<Lang, string[]>>
  video?: string
  poster?: Photo
  source: string
}
const each = (t: Tr): Tr => Object.fromEntries(LANGS.map((l) => [l, l === 'ro' ? keep(t[l]) : t[l]])) as Tr

export const getShows = async (archive: boolean): Promise<Show[]> => {
  const { docs } = await data.find({ collection: 'shows', limit: 0, sort: 'id' })
  return (docs as unknown as Show[])
    .filter((s) => s.archive === archive)
    .map((s) => ({ ...s, title: each(s.title), by: each(s.by), text: { ...s.text, ro: s.text.ro.map(keep) } }))
    .sort((a, b) => b.premiere[0]!.localeCompare(a.premiere[0]!))
}
export const getPhoto = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as Photo
export const plain = (s: string) => s.replaceAll('\u2060', '')
