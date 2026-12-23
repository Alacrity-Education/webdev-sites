export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Contact = {
  name: string
  phone: Action
  fax: Action
  email: string
  address: string[]
  hours: string
  map: string
  form: string
  cui: string
  registration: string
  bank: string
  iban: string
}
export type Block = { title?: string; text?: string; tone?: 'pale'; id?: string } & (
  | { blockType: 'machines' | 'parts' | 'offer' | 'contact' | 'where' }
  | { blockType: 'works'; ids?: number[]; link?: Action }
  | { blockType: 'columns'; columns: { title: string; text?: string[]; list?: string[] }[] }
  | { blockType: 'names'; names: string[] }
  | { blockType: 'links'; links: Action[] }
  | { blockType: 'placeholder' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** A model: its name, its number in the company's catalogue and, when it is not simply the name, its address. */
export type Model = [name: string, id: number, slug?: string]
export type Make = {
  id: number
  group: string
  slug: string
  name: string
  /** The make's page in the company's catalogue, and the list with all its parts where there is one. */
  official: string
  all?: string
  series: { t: string; m: Model[] }[]
}
export type Item = { name: string; note?: string; codes?: string[]; href: string }
/** One group of the product menu. It holds makes (content/makes), kinds of parts, single products or names. */
export type Group = {
  id: number
  slug: string
  title: string
  menu: string
  lead: string
  official: string
  also?: [string, string][]
  parts?: { title: string; href: string; photo: Media }[]
  items?: Item[]
  names?: string[]
}
export type Work = { id: number; group: string; title: string; href: string; photo: Media }
