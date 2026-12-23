/** A photo: linked, or our own copy in `public/images`. `small` is the 480 px copy the company's site already has. */
export type Media = { id?: number; alt: string; url: string; small?: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; parent?: Action; actions?: Action[]; image?: Media; caption?: Action }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

export type Colour = 'rosu' | 'negru' | 'gri' | 'marmura'
/** A finished monument from the company's catalogue. */
export type Model = {
  id: number
  slug: string
  stone: 'granit' | 'marmura'
  name: string
  place: string
  colours: Colour[]
  text: string
  /** Index in `photos` of the picture on the card, and the part to keep when it is cropped. */
  cover: number
  focus: string
  photos: Media[]
}
export type Company = {
  name: string
  slogan: string
  address: string
  phone: string
  email: string
  contact: string
  map: string
  form: string
  privacy: string
  social: Action[]
}
