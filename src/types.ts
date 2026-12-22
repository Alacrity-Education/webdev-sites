import type { Hours } from '@/hours/dates'

export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the drawing of a scanner beside the title. */
  drawing?: boolean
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

/** content/globals/lab.json: every fact that belongs to the medical centre as a whole. */
export type Lab = {
  name: string
  legalName: string
  /** The other two practices the official contact page names at the same address. */
  alsoListed: string[]
  kind: string
  city: string
  /** Pages of the official website. */
  official: { url: string; label: string; contact: string; hours: string; form: string; map: string }
  /** The centre's own services for booking and for laboratory results. Only linked, never copied. */
  booking: string
  results: string
  /** When the official pages were last read. */
  checked: string
  /** Numbers as published, one in each field. The dial form, {{contact.tel}}, is worked out in src/data/site.ts. */
  contact: { phone: string; phones: string[]; email: string; special: { label: string; phone: string }[] }
  address: string[]
  lat: number
  lng: number
  hours: Hours
  /** Rows of the week (0 is Monday) for which nothing is published. */
  unknown: number[]
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}

/** `days`: 0 is Monday. */
export type DoctorHours = { days: number[]; from: string; to: string; label?: string }
/** content/globals/doctors.json, as on the official page. Empty `hours`: none are published. */
export type Doctor = { id: string; name: string; roles: string[]; hours: DoctorHours[] }
export type Doctors = { source: string; items: Doctor[] }

/** content/globals/services.json. `href`: the service has its own page here; otherwise it is a card on /specialitati. */
export type Service = {
  id: string
  name: string
  official: string
  doctors: string[]
  href?: string
  text?: string
  list?: string[]
  phone?: string
}
export type Services = { source: string; groups: { id: string; title: string; items: Service[] }[] }
