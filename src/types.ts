export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
/** One shoe. Without `image` the card asks the visitor to request a photo. */
export type Model = { id: number; code: string; line: 'damen' | 'herren'; note?: string; page: string; image?: Media; zoom?: boolean }
export type Place = { label: string; lines: string[]; map: string }
export type Company = { name: string; phones: string[]; fax: string; email: string; places: Place[]; source: string }
/** A document on the company's own site. */
export type Doc = { label: string; detail: string; href: string }
