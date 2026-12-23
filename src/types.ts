export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }

export type Dept = 'geamuri' | 'parchet' | 'piatra'
/** content/globals/contact.json */
export type Contact = {
  departments: Record<Dept, { title: string; phone: string; phoneHref: string; emails: string[] }>
  address: string[]
}

/** One model from the company's galleries. `photo` is missing where the company shows none today. */
export type Model = { name: string; code?: string; text?: string; photo?: Media; /** Shown for its look: the text describes the photo and is no model name. */ sample?: boolean }
/** content/globals/catalog.json */
export type Category = { id: string; dept: Dept; title: string; href: string; models: Model[] }
export type Catalog = { categories: Category[] }

export type Hero = { title: string; lead?: string; image?: Media; caption?: string; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
