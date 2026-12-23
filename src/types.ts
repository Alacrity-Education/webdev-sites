export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** All widths of the picture, smallest first; the last one is `url`. */
  variants: { url: string; width: number }[]
  /** The catalogue page the picture was cut from. */
  source: string
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; image?: Media }
export type Contact = { name: string; phone: Action; email: string; address: string[] }

export type Rim = {
  id: number
  code: string
  name: string
  /** Also the anchor on /rims and the id of the drawing in public/profiles.svg. */
  slug: string
  sizes: { wheel: number; size: string; grams: number }[]
  /** Cross-section in mm. */
  profile: { height: number; inner: number; outer: number }
  holes: number[]
  tyre: string
  brake: string
  ebike?: boolean
  options: string[]
  /** Only where the firm has a photo without a customer's decals. */
  wheels?: Media
  section: Media
}

export type Column = { title: string; text: string[]; link?: Action }
export type ProseSection = { id?: string; title: string; text: string[]; list?: string[]; image?: Media }
export type Block = { title?: string; tone?: 'pale' } & (
  | { blockType: 'rims' | 'order' | 'contact' }
  | { blockType: 'profiles' | 'matrix'; text: string }
  | { blockType: 'split'; image: Media; text: string[]; list: string[]; link: Action }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'prose'; sections: ProseSection[] }
  | { blockType: 'request'; list: string[] }
  | { blockType: 'note'; text: string }
)
export type Page = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: { title?: string; description: string } }
