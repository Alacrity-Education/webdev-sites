export type Lang = 'ro' | 'en'
export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Part of the photo that stays visible when it is cropped, for example "45% 50%". */
  focus?: string
  /** Widths of a copy we made; linked photos have one size only. */
  variants?: { url: string; width: number; height: number }[]
}
export type Action = { label: string; href: string }

export type Hero = {
  title: string
  lead?: string
  note?: string
  photo?: Media
  actions?: Action[]
}

export type Block = { blockType: string } & Record<string, unknown>

export type Page = {
  id: number
  /** "home", "services", or "ro", "ro/servicii" for the Romanian pages. */
  slug: string
  lang: Lang
  /** Slug of the same page in the other language. */
  pair: string
  title: string
  hero: Hero
  layout: Block[]
  /** The same page on the official website. */
  source?: Action
  meta: { title?: string; description: string }
}
