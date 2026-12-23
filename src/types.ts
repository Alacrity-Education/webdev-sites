export type Lang = 'ro' | 'en'
export type Text = Record<Lang, string>
export type Image = { url: string; width: number; height: number; alt: string; caption?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Image; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** Address without the first slash; the Romanian home page is "home", the English one "en". */
  slug: string
  /** The same page in the other language. */
  twin: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Product = { name: Text; packs: Record<Lang, string[]>; image?: Omit<Image, 'alt'>; cover?: boolean }
export type ProductGroup = { id: Text; name: Text; items: Product[] }
export type Contact = { name: string; address: string; map: string; phones: { label: Text; text: Text; href: string }[]; email: string }
