export type Lang = 'ro' | 'en'
export type Text = Record<Lang, string>
export type Media = { id: number; alt: string; altEn?: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
/** One project of the portfolio, in content/works/. */
export type Work = {
  id: number
  slug: string
  title: Text
  place: Text
  model: Media
  section: Media
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** '' is the language's home page. */
  slug: string
  /** The same page in the other language. */
  other: string
  title: string
  hero: { title: string; lead?: string; work?: Work }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  legalName: string
  phone: Text
  phoneHref: string
  email: string
  address: Record<Lang, string[]>
  /** The point the firm marks on its own map. */
  map: string
  /** The contact form on the firm's own site, in each language. */
  form: Text
}
