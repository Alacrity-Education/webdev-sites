export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; caption?: string; url: string; width: number; height: number; whole?: boolean }
export type Action = { label: string; href: string }

export type Hero = {
  title: string
  lead?: string
  photo?: Media
  actions?: Action[]
}

export type Block = { blockType: string } & Record<string, unknown>

export type Page = {
  id: number
  /** "home", "despre", or "en", "en/about" for the English pages. */
  slug: string
  lang: Lang
  /** Slug of the same page in the other language. */
  pair: string
  title: string
  hero: Hero
  layout: Block[]
  /** Pages of the official site the facts come from, listed at the end of the page. */
  sources?: Action[]
  meta: { title?: string; description: string }
}
