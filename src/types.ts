export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; photos?: Media[]; jump?: Action[]; /** Shows the 112 line. */ urgent?: boolean }

type Base = { id?: string; title: string; tone?: 'pale' }
export type Block =
  | ({ blockType: 'services'; items: { title: string; text: string; label: string; href: string }[] } & Base)
  | ({ blockType: 'text'; text: string[]; actions?: Action[] } & Base)
  | ({ blockType: 'split'; text: string[]; image: Media; actions?: Action[] } & Base)
  | ({ blockType: 'pair'; intro?: string[]; items: { title: string; text: string; image: Media }[] } & Base)
  | ({ blockType: 'list'; intro?: string[]; lead?: string; items: string[]; one?: boolean } & Base)
  | ({ blockType: 'prices'; ask: string; rows: { label: string; price: string; detail?: string }[]; after?: string[] } & Base)
  | ({ blockType: 'docs'; intro?: string[]; items: { label: string; text: string; href: string }[] } & Base)
  | ({ blockType: 'group' } & Base)
  | { blockType: 'contact'; id?: string; title?: string; full?: boolean }
  | { blockType: 'gallery'; items: Media[] }
  | { blockType: 'placeholder'; text: string }

export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

export type Company = {
  name: string
  legalName: string
  kind: string
  official: { url: string; label: string }
  contact: { phone: string; mobiles: string[]; fax: string; email: string; office: string }
  address: string
  map: { lat: number; lng: number }
}
export type FooterData = { pages: Action[]; group: { label: string; href?: string }[]; notice: string }
