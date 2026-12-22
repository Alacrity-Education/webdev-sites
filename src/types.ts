export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  actions?: Action[]
  /** Where the drawing on the front page comes from. */
  source?: string
}
type Phone = { label: string; href: string }
export type Contact = {
  name: string
  address: string[]
  sales: { phones: Phone[]; email: string }
  office: { phone: Phone; email: string }
  register: string
  vat: string
  mapLink: string
}
/** How a door is drawn by components/DoorDrawing.tsx. Measures are drawn only where the company publishes them. */
export type Draw = { leaves?: 1 | 2; locks?: 1 | 2; glass?: 'plain' | 'stained'; low?: boolean; wide?: boolean; out?: boolean; measure?: string; side?: 'height' }
export type Model = { code: string; colours?: string; note?: string }
export type Range = { id: string; label: string; title: string; text?: string; draw: Draw; models: Model[]; more?: string; url: string }
export type Ranges = { metal: Range[]; interior: Range[] }
export type Dealer = { county: string; name: string; phone: string }
export type Dealers = { list: Dealer[]; none: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to call the sales department. */
  ask?: boolean
  meta: { title?: string; description: string }
}
