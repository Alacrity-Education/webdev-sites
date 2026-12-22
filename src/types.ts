export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page only. */ drawing?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/clinic.json */
export type Clinic = {
  name: string
  kind: string
  city: string
  official: { url: string; label: string; contact: string }
  /** When the official pages were last read. */
  checked: string
  phones: { number: string; who: string }[]
  email: string
  address: { street: string; town: string }
  hours: string
  map: { lat: number; lng: number }
}

/** content/services/*.json: one treatment, in the clinic's own words. */
export type Service = {
  id: number
  group: string
  slug: string
  title: string
  lead: string
  /** The figures a patient asks about first. Only what the text gives. */
  facts: { label: string; text: string }[]
  sections: { title: string; text: string[] }[]
  source: string
}

/** content/globals/services.json, with the services of each group filled in. */
export type Group = {
  slug: string
  name: string
  lead: string
  note?: { id: string; title: string; text: string[] }
  services: Service[]
}
