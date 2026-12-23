export type Action = { label: string; href: string }
/** A linked photo, filled in from content/media by src/data. */
export type Photo = { alt: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one */
  up?: Action
  /** What the company does for this service, in its own words: design, sale, installation… */
  offer?: string[]
  actions?: Action[]
  image?: Photo
  /** Front page: the numbered services on the plan of the house */
  plan?: Action[]
}
export type Contact = { legal: string; phones: { label: string; value: string; href: string }[]; email: string; address: string[] }
/** One entry of the company's portfolio. `kinds` are the keys of `Portfolio.kinds`. */
export type Client = { name: string; systems: string; kinds: string[] }
export type Portfolio = { kinds: { key: string; label: string }[]; clients: Client[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
