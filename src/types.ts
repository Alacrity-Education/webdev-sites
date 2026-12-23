export type Action = { label: string; href: string }
export type Media = { id: number; alt: string; caption: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the photo of the building beside the list of cabinets on each floor. */
  directory?: boolean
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

/** content/globals/floors.json, top floor first, as in the photo. */
export type Floors = { photo: Media; floors: { name: string; items: Action[] }[] }

/** content/globals/schedule.json. `week` is Monday to Friday; null means nothing is published for that day. */
export type Doctor = { name: string; week: (string | null)[] }
export type Cabinet = { id: string; name: string; cas?: boolean; doctors: Doctor[] }

/** content/globals/clinic.json: every fact that belongs to the clinic as a whole. */
export type Clinic = {
  name: string
  fullName: string
  company: string
  kind: string
  official: { url: string; label: string; contact: string }
  /** When the official pages were last read. */
  checked: string
  /** `phone` as people read it. The dial form, {{contact.tel}}, is worked out from it in src/data/site.ts. */
  contact: { phone: string; mobile: string; fax: string; email: string }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  address: { street: string; lines: string[] }
}
