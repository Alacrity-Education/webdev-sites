export type Photo = { alt: string; url: string; width: number; height: number }
export type Media = Photo & { id: number; variants?: { url: string; width: number }[] }
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string; image?: Media; actions?: Action[] }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type SectionName = 'projects' | 'products' | 'classic'
/** One gallery of the firm's website: a project, a product or a category of works. */
export type Work = {
  /** The number of the gallery on mobiromantik.ro; `order` is its place in the list there. */
  id: number
  order: number
  slug: string
  section: SectionName
  title: string
  /** The Romanian title, where `title` is a translation of it. */
  original?: string
  group: string
  total: number
  cover: { alt: string; small: string; large: string }
  photos: Photo[]
  summary?: string
  text?: string[]
  rows?: { label: string; text: string }[]
}
export type Company = {
  name: string
  address: string[]
  phone: string
  mobile: string
  mobileName: string
  fax: string
  email: string
  register: string
  taxId: string
  form: string
  facebook: string
  map: string
}
