export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; media?: Media; actions?: Action[] }
export type MapLabel = { text: string; x: number; y: number; /** hidden on phones */ wide?: boolean }
export type Shop = {
  id: string
  name: string
  address: string
  phone: Action
  /** [days, hours] as published */
  hours: [string, string][]
  route: Action
  map: { src: string; alt: string; pin: [number, number]; pinLabel: string; labels: MapLabel[] }
  mapNote?: string
}
export type Contact = {
  name: string
  shops: Shop[]
  hoursNote: string
  email: string
  service: { title: string; phones: Action[] }
  /** address for job applications */
  careers: string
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
