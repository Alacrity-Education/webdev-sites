export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Style = 'moderna' | 'clasica'
/** One product of the company: it publishes a name and a picture for each. */
export type Model = {
  id: number
  name: string
  kind: 'pergola' | 'copertina'
  style: Style
  variant: string
  /** What the picture shows. */
  seen: string
  image: Media
  /** The part to keep where the picture is cropped: on the cards of the canopies, which have much white around them, and on the front page.
   *  A canopy without it is shown whole. */
  focus?: string
  official: string
}
export type Offer = { title: string; text: string; lines: string[]; photo: string }
export type Contact = { name: string; email: string; web: string; offer: Offer }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Links to the sections of the page. */
  jump?: Action[]
  /** Front page: choose a pergola and see it. */
  picker?: boolean
  /** Shows the e-mail address, large. */
  contact?: boolean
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
