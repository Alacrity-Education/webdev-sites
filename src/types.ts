export type Lang = 'ro' | 'en'
/** One text in both languages. */
export type Both<T = string> = Record<Lang, T>
export type Action = { label: string; href: string }
/** A linked picture, filled in from content/media by src/data. */
export type Photo = { alt: string; altEn: string; url: string; width: number; height: number }
export type Hero = { title: string; lead?: string; actions?: Action[]; up?: Action }
export type Contact = { legal: string; city: Both; phones: { label: Both; value: Both; href: string }[]; emails: string[] }
export type Fact = { label: string; value: string }
export type Service = {
  key: string
  slug: Both
  title: Both
  lead: Both
  image: Photo
  facts: Both<Fact[]>
  steps?: Both<string[]>
  /** Numbers in the service presentation (content/globals/systems.json). */
  systems: number[]
}
export type ServiceGroup = { title: Both; text: Both; keys: string[]; cover: string }
export type System = { n: number; name: Both; text?: Both; rating?: Both; approved?: boolean; at: [number, number][]; image: Photo }
export type Project = { name: Both; works: Both[]; services: string[]; letter?: string }
export type Letter = { id: string; company: string; text?: Both; period?: Both; href?: string; kind?: Both }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  lang: Lang
  /** The same page in the other language. */
  alt: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
