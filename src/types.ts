/** One piece of equipment from the drawing on the front page, in public/<name>.svg. */
export type Drawing = 'camera' | 'vitrina' | 'clima' | 'servire'
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; drawing?: Drawing; actions?: Action[] }
export type Contact = {
  name: string
  phones: { label: string; value: string; href?: string }[]
  email: string
  address: string[]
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
