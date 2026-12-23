export type Media = { id: number; alt: string; url: string; width: number; height: number }

/** A product as listed in the shop: name, code, page on the official site, photo file (equipment only). */
export type Product = { n: string; c: string; u: string; i?: string }
export type Sub = { slug: string; title: string; page: string; tile?: string; photos?: boolean; products: Product[] }
export type Doc = { label: string; href: string; note: string }
export type Brand = {
  slug: string
  title: string
  /** Shorter name, for menus and lists. */
  short?: string
  /** The page is written in content/pages, not built from the catalogue. */
  custom?: boolean
  text?: string[]
  page: string
  logo?: Media
  image?: Media
  sections?: { title?: string; subs: Sub[] }[]
  products?: Product[]
  photos?: boolean
  docs?: Doc[]
}
export type Group = { slug: string; title: string; short: string; custom?: boolean; image: Media; brands: Brand[] }

/** content/globals/contact.json */
export type County = { county: string; rep: string; role: string; page: string; delivery?: string }
export type Branch = { city: string; address: string; post: string; phone: string; note?: string }
export type Contact = {
  phone: string
  phoneHref: string
  fax: string
  email: string
  company: string
  address: string
  post: string
  login: string
  form: string
  branches: Branch[]
  counties: County[]
}

export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
