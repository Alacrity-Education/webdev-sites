import type { Day } from '@/utilities/hours'

export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only. */
  image?: Media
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

/** content/globals/clinic.json */
export type Clinic = {
  name: string
  city: string
  official: { url: string; label: string }
  contact: { phone: string; fax: string; email: string; address: string[]; hours: string; map: { lat: number; lng: number }; directions: string }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}

/** content/globals/doctors.json. `page`: the doctor has a page of their own at /medici/<id>. */
export type Doctor = {
  id: string
  name: string
  role: string
  skills?: string
  page?: boolean
  bio?: string[]
  days?: Day[]
}
export type Doctors = { items: Doctor[]; staff: { name: string; role: string }[] }

export type Price = { name: string; price: string; note?: string }
/** content/globals/specialties.json. `page`: the address of its own page, otherwise it is a section of the list. */
export type Specialty = {
  id: string
  name: string
  doctors: string[]
  page?: boolean
  text?: string
  prices?: Price[]
  priceNote?: string
}

export type TestGroup = { id: string; name: string; tests: Price[] }
/** content/globals/lab.json */
export type Lab = {
  rows: { label: string; /** Heading above this row. */ group?: string; days: Day[] }[]
  /** Shown in the search box; must find something. */
  example: string
  groups: TestGroup[]
}
