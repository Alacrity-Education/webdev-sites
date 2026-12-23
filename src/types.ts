import type { DayHours } from '@/hours/dates'

export type Action = { label: string; href: string }
/** content/media/*.json. `url` is the address on the clinic's own website. */
export type Media = { id: number; alt: string; url: string; width: number; height: number; focus?: string; zoom?: number }
export type Hero = { title: string; lead?: string; photo?: Media; actions?: Action[]; front?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** One of the clinic's two addresses. `point` is latitude and longitude, from the maps on its own contact page. */
export type Location = {
  id: string
  name: string
  offers: string[]
  address: { lines: string[]; near?: string; point: [number, number] }
  contact: { phone: string; mobile: string; email: string }
  /** Published hours of each service; `week` starts on Monday, null means that no hours are published for the day. */
  hours: { service: string; label: string; week: DayHours[] }[]
}

/** content/globals/clinic.json: every fact that belongs to the clinic as a whole. */
export type Clinic = {
  name: string
  official: { url: string; label: string }
  email: string
  facebook: string
  locations: Location[]
  ambulance: { phones: string[] }
  services: string[]
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}
