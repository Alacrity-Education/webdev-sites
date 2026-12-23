export type Action = { label: string; href: string }
/** A photo from content/media, linked from farlilcom.ro. */
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  /** A drawing from public/, beside the title on the home page. */
  drawing?: string
  /** A photo beside the title on the other pages. */
  image?: Media
  /** Where the photo is cropped around, for example "80% 50%". */
  focus?: string
  actions?: Action[]
}
export type Company = { legalName: string; street: string; town: string; mobile: string; landline: string; email: string; hours: string; hoursNote: string; form: string }
/** The firm's indicative prices, in its own order. */
export type Tariffs = { items: { id: string; label: string; note?: string; price: string; unit?: string }[]; terms: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
