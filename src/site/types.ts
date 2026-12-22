export type Lang = 'ro' | 'en'
/** Text in both languages. */
export type Two<T = string> = Record<Lang, T>

/** Text fields accept the inline marks handled by <Rich>: [text](url), **bold**, {{placeholder}}. */
export type Img = {
  id: number
  url: string
  alt: string
  altEn: string
  width: number
  height: number
  /** Shown under the photo, when the author is known. */
  credit?: string
  focus?: string
  sizes?: { small?: { url: string; width: number; height: number } }
}
export type LinkItem = { label: string; href: string; note?: string }
export type Block = { blockType: string; [key: string]: unknown }
/** The Romanian and the English page with the same `id` are the same page. */
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}

export type Mark = { shape: 'banda' | 'cruce' | 'triunghi'; color: 'rosu' | 'albastru' | 'galben' }
export type Trail = {
  id: number
  mark: Mark
  /** Where it starts; the lists are grouped by it. */
  start: string
  name: Two
  route: Two
  km: number
  up: number
  down?: number
  time: Two
  timeDown?: Two
  level: Two
  /** Stretch the park advises against in winter; missing when it can be walked after checking the weather. */
  noWinter?: Two
  note?: Two
  intro: Two
  stops: { alt?: number; name: Two; text: Two }[]
  photos: Img[]
  /** Drawn on the map, in the units of the official trail map (see TrailMap). */
  path: string
  badge: [number, number]
}
export type NewsDoc = { id: number; date: string; kind: 'parc' | 'posturi' | 'mediu'; title: Two; text?: Two; url: string }
export type Legend = {
  id: number
  key: string
  title: Two
  teaser: Two
  text: Two<string[]>
  audio?: Partial<Two>
  photo?: Img
}
