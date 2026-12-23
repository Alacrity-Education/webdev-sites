export type Action = { label: string; href: string }
export type Photo = { id: number; alt: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  /** `shelf`: the whole range under the title (home page). Otherwise a drawing from public/ or a photo stands beside the text. */
  shelf?: boolean
  drawing?: string
  photo?: Photo
  /** The firm's own small photo, shown at its real size. */
  sample?: { photo: Photo; caption: string }
  /** Published price, with the request to confirm it. */
  price?: { value: string; note: string }
  actions?: Action[]
}
export type Company = {
  name: string
  legalName: string
  address: string
  town: string
  mobile: string
  phone: string
  person: string
  email: string
  form: string
  map: string
  cui: string
  register: string
}
/** The five products, in the order used on every page. */
export type Range = { items: { name: string; note: string; text: string; href: string; drawing: string }[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
