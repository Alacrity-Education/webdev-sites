export type Variant = { url: string; width: number; height: number }
export type Media = Variant & { id: number; alt: string; focus?: string; variants?: Variant[] }
export type Photo = { image: Media; caption?: string }
export type Spec = [label: string, value: string | string[]]
/** Cleanroom classes: `ab` is 1, 10 and 100 (A/B), `cd` is 1.000 to 100.000 (C/D). */
export type RoomClass = 'ab' | 'cd'
export type Product = {
  code: string
  id: string
  name?: string
  classText?: string
  classes?: RoomClass[]
  specs: Spec[]
  photos?: Photo[]
}
export type Section = {
  id: string
  title: string
  /** `classes` draws the table by cleanroom class, `advice` the firm's cleaning advice. */
  kind?: 'classes' | 'advice'
  text?: string[]
  /** What all products of the section have in common. */
  common?: Spec[]
  products: Product[]
  /** Offered by the firm, without published data. */
  ask?: string | string[]
  columns?: { title: string; text: string[] }[]
}
export type Group = { id: number; slug: string; menu: string; title: string; lead: string; sections: Section[] }
export type Link = { label: string; href: string }
export type Contact = { name: string; phone: Link; email: string; catalog: string; missing: string[] }
