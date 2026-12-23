import type { DayHours, Hours } from '@/utilities/dates'

export type Media = { id: number; alt: string; url: string; width: number; height: number; variants?: { url: string; width: number }[] }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; sketch?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type PlaceId = 'magazin' | 'atelier'
export type Place = {
  name: string
  street: string
  city: string
  phones: string[]
  /** Monday first; null is closed or not published. */
  week: DayHours[]
  /** Shown instead of open or closed during the holiday closures. */
  ask?: string
  rows: { days: string; time: string; from: number; to: number }[]
  map: string
}
export type Company = {
  name: string
  legalName: string
  emails: string[]
  holidays: Hours['special']['periods']
  holidayNotice: string
  places: Record<PlaceId, Place>
}
