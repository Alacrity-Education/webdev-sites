/** Part of a picture to show, in its own pixels. The viewer always shows the whole picture. */
export type Rect = { x: number; y: number; w: number; h: number }
export type Media = {
  id: number
  alt: string
  /** Short visible caption. */
  title?: string
  url: string
  width: number
  height: number
  crop?: Rect
  /** Plans and boards with a white ground: shown with a thin border. */
  drawing?: boolean
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Facts = { title?: string; rows: [string, string][] }
export type Project = {
  id: number
  slug: string
  title: string
  /** One line under the title on cards. */
  note: string
  category: string
  text: string[]
  facts?: Facts[]
  /** The first one stands for the project everywhere. */
  images: Media[]
  description: string
  source: string
}
export type Category = {
  slug: string
  label: string
  text?: string
  projects?: number[]
  pictures?: Media[]
  missing?: string
}
export type Company = {
  name: string
  street: string
  city: string
  phone: string
  phoneHref: string
  email: string
}
