export type Action = { label: string; href: string; /** Outlined even when it comes first. */ quiet?: boolean }
export type ProductId = 'ferestre' | 'usi' | 'rulouri' | 'garaj' | 'jaluzele' | 'pervaze' | 'plase' | 'grile' | 'sticla'
/** One product. `label` is also the name of the part on the drawing of the house. */
export type Product = { id: ProductId; label: string; href: string; short: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  actions?: Action[]
  /** The product drawn beside the title. */
  drawing?: ProductId
}
export type Place = { title: string; address: string[]; phone: Action; mapLink: string }
export type Contact = { name: string; email: string; places: [Place, Place]; film: string; facebook: string; official: string }
/** One Rehau profile. The home page, the comparison and the page about windows all read it from here. */
export type Profile = {
  id: string
  name: string
  /** Depth of the frame and the thickest glass, in mm, for the drawing. */
  depth: number
  glass: number
  frame: string
  glazing: string
  chambers: string
  seals: string
  thermal: string
  sound: string
  air: string
  rain: string
  points: string[]
}
/** One insulating glass unit. `panes`: true where the pane carries a low-e coating. */
export type Glass = { id: string; name: string; build: string; total: number; panes: boolean[]; argon: boolean; light: string; ug: string; uv: string }
export type WorkGroup = { title: string; items: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to call or write. */
  ask?: boolean
  meta: { title?: string; description: string }
}
