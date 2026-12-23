export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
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

export type Use = 'consum' | 'industrializare' | 'samanta-a' | 'samanta-b'
export type Potato = {
  name: string
  uses: Use[]
  image: Media
  /** The photo has its own background: it fills the card. */
  cover?: boolean
  /** Maturity, shape, skin, flesh, dry matter, eyes, yield, tuber size: the order of POTATO_TRAITS. */
  traits: string[]
}
/** `from` and `to` are months, 1 to 12. */
export type Sale = { product: string; href: string; from: number; to: number; months: string; pack: string }
