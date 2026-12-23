export type Action = { label: string; href: string }
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: a photo beside the list of services. */
  image?: Media
  services?: boolean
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

/** content/globals/clinic.json: every fact that belongs to the clinic as a whole. */
export type Clinic = {
  name: string
  fullName: string
  kind: string
  official: { url: string; label: string; booking: string }
  /** `phone` as people read it. The dial form, {{contact.tel}}, is worked out from it in src/data/site.ts. */
  contact: { phone: string; email: string }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  address: { lines: string[] }
}

/** content/globals/people.json. Hours are kept here only: every page reads them from this file. */
export type Person = {
  id: string
  name: string
  /** Empty when the clinic does not publish it: shown as a placeholder. */
  role: string
  short?: string
  image?: Media
  /** Which part of the photo stays visible in the square, as CSS object-position. */
  focus?: string
  /** Monday to Friday; "" is a day without hours. */
  week?: string[]
  /** Instead of `week`, when the days are not published. */
  hours?: string
}
export type People = { sampling: string[]; people: Person[] }
export type Service = { id: string; title: string; short: string; text?: string; people?: string[] }
