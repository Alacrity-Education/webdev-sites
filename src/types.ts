export type Lang = 'ro' | 'en' | 'fr'
/** The same page in each language; used by the language switch. */
export type Key = 'home' | 'about' | 'products' | 'snails' | 'gallery' | 'contact'
export type Media = { id: number; alt: Record<Lang, string>; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string }
export type Row = { label: string; value: string }
export type Hero = { title: string; lead: string; image?: Media; focus?: string; caption?: string; actions?: Action[] }
export type Steps = { title: string; steps: string[] }
export type Species = {
  name: string
  common: string
  image: Media
  /** Shell diameter in millimetres. */
  min: number
  max: number
  text?: string
  rows?: Row[]
}

type Base = { title: string; id?: string; tone?: 'pale'; intro?: string[] }
export type Block =
  | (Base & { blockType: 'cards'; items: { title: string; text: string; image: Media; focus?: string; rows: Row[]; action?: Action }[] })
  | (Base & {
      blockType: 'split'
      text: string[]
      list?: string[]
      rows?: Row[]
      note?: string
      image: Media
      focus?: string
      caption?: string
      flip?: boolean
      actions?: Action[]
    })
  | (Base & { blockType: 'process'; start: Steps; branches: (Steps & { result: string })[]; notes?: string[] })
  | (Base & { blockType: 'species'; short?: boolean; items: Species[]; action?: Action })
  | (Base & { blockType: 'album'; photos: Photo[] })
  | (Base & { blockType: 'facts'; rows: Row[]; note?: string; actions?: Action[] })
  | (Base & { blockType: 'missing'; items: string[] })

export type Page = {
  id: number
  lang: Lang
  key: Key
  /** "" is the home page; English and French addresses start with "en" and "fr". */
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = { name: string; phone: string; fax: string; email: string; map: string }
