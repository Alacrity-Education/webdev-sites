export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string; image?: Media }
  /** The pages above this one. */
  parents?: Action[]
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  legalName: string
  city: string
  /** The street address, or the note that it is still missing. */
  addressMissing: string
  phone: string
  phoneHref: string
  mobile: string
  mobileHref: string
  email: string
  registration: string
}
/** One finished work, in content/works/. */
export type Work = {
  id: number
  slug: string
  title: string
  place: string
  technology: string
  /** The page that shows it. */
  page: string
  /** One line for lists. */
  size: string
  facts: [string, string][]
  text: string[]
  photos: Media[]
}
