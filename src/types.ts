export type Lang = 'ro' | 'en'
/** A text in both languages of the site. */
export type T = Record<Lang, string>

export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number }

export type Product = {
  name: T
  /** What the photo shows, in a few words. */
  text?: T
  /** As the catalogue prints them: L length, B width, H height, G thickness. */
  sizes?: { part?: T; size: string }[]
  photo: Media
}
export type CatalogKey = 'tables' | 'fireplaces' | 'beds' | 'toys' | 'other'
export type PageKey = 'home' | CatalogKey | 'order' | 'contact'
export type Catalog = {
  id: number
  key: CatalogKey
  title: T
  lead: T
  groups: { id?: string; title?: T; items: Product[] }[]
}
