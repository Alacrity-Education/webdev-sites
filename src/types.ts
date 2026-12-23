export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Doc = Action & { note: string }
export type List = { title?: string; items: string[] }
export type Table = { title: string; cols: string[]; rows: string[][] }

/** One model or family on a category page. */
export type Section = {
  id: string
  title: string
  /** Lines of the model index: name and a few words. */
  index?: [string, string][]
  /** Model codes found by the search on /produse; each is a table row with its own #id. */
  keys?: string[]
  photos?: Media[]
  /** Pictures wider than the photo column. */
  wide?: Media
  gallery?: Media[]
  diagram?: Media
  caption?: string
  text?: string[]
  specs?: [string, string][]
  lists?: List[]
  terms?: [string, string][]
  tables?: Table[]
  folds?: List[]
  docs?: Doc[]
}
export type Category = { id: number; slug: string; group: string; title: string; lead: string; sections: Section[]; source: string }

/** A group item is a category page (`slug`) or a range offered on request (`id`, `title`). */
export type GroupItem = { slug?: string; id?: string; title?: string; text: string; photo?: Media }
export type Group = { id: number; slug: string; title: string; short?: string; step: string; lead: string; items: GroupItem[] }

export type PageBase = { id: number; slug: string; title: string; lead: string; meta: { title?: string; description: string } }
export type HomePage = PageBase & {
  photo: Media
  headline: string[]
  chain: { title: string; text: string; photos: Record<string, Media> }
  uses: { title: string; text: string; rows: [string, [string, string][]][] }
  sensors: { title: string; text: string; action: Action; photo: Media }
}
export type ProductsPage = PageBase & { wireless: { title: string; text: string; photo: Media } }
export type SensorsPage = PageBase & { photo: Media; steps: string[]; doc: Doc; families: string[] }
export type PartnersPage = PageBase & { partners: { title: string; text: string; items: string[]; photos: Media[]; link?: Action }[] }
export type ContactPage = PageBase & { fields: [string, string][] }
export type Contact = { name: string; role: string; address: string[]; missing: string[]; form: string; map: string }
