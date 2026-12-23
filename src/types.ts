export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** A drawing beside the title of an inner page. */
  drawing?: { src: string; alt: string }
  /** The wide drawing of the home page, with a smaller one for phones. */
  scene?: { wide: string; small: string; alt: string; caption: string }
}
export type Company = {
  name: string
  legalName: string
  taxCode: string
  register: string
  capital: string
  address: string
  phones: string[]
  email: string
  /** An e-mail with the subject and a few empty lines to fill in. */
  request: Action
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
