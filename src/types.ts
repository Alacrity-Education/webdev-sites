import type { Hours } from '@/hours/dates'

export type Action = { label: string; href: string }
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the heart beside the title and the other phone numbers under the buttons. */
  front?: boolean
  /** A small photo beside the title. */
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

/** One week of opening hours. `unknown`: rows (0 is Monday) without hours. */
export type NamedHours = Hours & { title: string; unknown?: number[] }

/** content/globals/clinic.json: every fact that belongs to the medical centre as a whole. */
export type Clinic = {
  name: string
  legalName: string
  registration: string
  city: string
  official: { url: string; label: string; contact: string }
  /** One number in each field. {{contact.tel}}, the dial form, is worked out in src/data/site.ts. */
  contact: { phone: string; phones: string[]; fax: string; email: string; facebook: string }
  address: string[]
  hours: Record<'centru' | 'recoltare' | 'farmacie', NamedHours>
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}

/** `days`: 0 is Monday. */
export type Slot = { days: number[]; from: string; to: string }
/** `status`: "appointment" = only by appointment; "confirm" = the published hours need a phone call first. `check`: the hours are shown with a request to confirm the day. No hours: visitors are asked to call. */
export type Doctor = { name: string; title?: string; skills?: string; status?: 'appointment' | 'confirm'; check?: boolean; hours: Slot[] }
/** content/globals/specialties.json. `href`: the speciality has its own page; otherwise it is a section of its group's page. */
export type Specialty = { id: string; name: string; href?: string; text?: string; list?: string[]; missing?: string; /** Everyday words for the search. */ words?: string; doctors: Doctor[] }
export type SpecialtyGroup = { id: string; title: string; href: string; items: Specialty[] }
export type Specialties = { groups: SpecialtyGroup[] }

export type Test = { name: string; note?: string }
export type TestGroup = { id: string; name: string; tests: Test[] }
export type Tests = { example: string; groups: TestGroup[] }
