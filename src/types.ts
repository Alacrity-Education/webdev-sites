export type Action = { label: string; href: string }
export type Media = {
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number; height: number }[]
}
export type Block = { blockType: string; id?: string; title?: string; tone?: 'plain' | 'pale' | 'cyan' } & Record<string, unknown>
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Site = {
  name: string
  legalName: string
  kind: string
  official: { url: string; label: string }
  contact: { phone: string; mobile: string; address: string; addressMore: string; map: string; days: string; hours: string }
  logo: { src: string; light: string; width: number; height: number }
  theme: Record<string, string>
}
export type Term = { id: string; title: string; also?: string; text: string[] }
