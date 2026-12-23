export type Lang = 'ro' | 'en'
export type Text = Record<Lang, string>
export type Media = {
  id: number
  alt: string
  altEn: string
  url: string
  width: number
  height: number
  caption?: Text
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** '' is the language's home page. */
  slug: string
  /** The same page in the other language. */
  other: string
  title: string
  hero: { title: string; lead: string }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  legalName: string
  phone: Text
  phoneHref: string
  fax: Text
  email: string
  address: Record<Lang, string[]>
  map: string
}
