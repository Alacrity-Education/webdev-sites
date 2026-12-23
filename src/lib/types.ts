export type Media = { id: number; alt: string; url: string; width: number; height: number; mimeType: string; sizes: Record<string, never> }
export type Link = { label: string; href: string }
export type Company = {
  name: string
  legalName: string
  mobiles: Link[]
  landline: Link
  email: string
  address: string[]
  gps: string
  directions: string
  hours: string
  hoursNote: string
  official: string
}
export type Album = { title: string; text: string; href: string }

export type Block =
  | { blockType: 'hero'; title: string; lead: string; actions: Link[]; tiles: Media[] }
  | { blockType: 'reach' }
  | { blockType: 'services'; title: string; items: { title: string; text: string; link: Link }[] }
  | { blockType: 'plate'; title: string; text: string; rows: [string, string][]; action?: Link }
  | { blockType: 'albums'; title: string; text: string; items: Album[] }
  | { blockType: 'place'; title: string }
  | { blockType: 'head'; title: string; lead: string }
  | { blockType: 'side'; image: Media; lists: { title: string; items: string[] }[] }
  | { blockType: 'photos'; images: Media[]; title?: string; text?: string }
  | { blockType: 'text'; title: string; text: string[] }
  | { blockType: 'ask'; title: string; text: string; album?: Link }
  | { blockType: 'tour'; id: string; title: string; text: string; image: Media; action: Link; missing: string }
  | { blockType: 'details' }
  | { blockType: 'missing'; title: string; items: string[] }

export type Page = {
  id: number
  slug: string
  _status: 'published' | 'draft'
  layout: Block[]
  meta: { title: string; description: string }
}
