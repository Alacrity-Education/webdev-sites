/** Shapes of the files in content/. */
export type Lang = 'hu' | 'ro' | 'en'

export type Media = {
  id: string
  alt: string
  alts?: Partial<Record<Lang, string>>
  url: string
  width: number
  height: number
  focus?: string
  /** Smaller copies, only for the photos resized for this site. */
  variants?: { url: string; width: number; height: number }[]
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: string
  lang: Lang
  slug: string
  /** Pages with the same key say the same thing in another language. */
  key: string
  /** Where the language switch leads when no page has the same key. */
  parent?: string
  title: string
  description: string
  lead?: string
  layout: Block[]
}
export type Phone = { label: string; number: string }
export type Site = {
  name: string
  /** The organisation's own website, in this language. */
  official: string
  officialLabel: string
  home: string
  logo: { src: string; light: string; width: number; height: number }
  address: string[]
  mapUrl: string
  phones: Phone[]
  email: string
  /** The booking form on the organisation's own website, if it has one in this language. */
  form?: Action
  notice: string
  more: { label: string; links: Action[] }
  notFound: Action[]
}
