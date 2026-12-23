export type Action = { label: string; href: string }
export type Media = {
  id: number
  alt: string
  focus?: string
  url: string
  width: number
  height: number
  variants?: { url: string; width: number; height: number }[]
}
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the building beside the title and the weekly timetable. */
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

/** content/globals/clinic.json: every fact that belongs to the centre as a whole. */
export type Clinic = {
  name: string
  fullName: string
  kind: string
  official: { url: string; label: string }
  contact: { onCall: string; office: string; email: string }
  /** One row per timetable; `days` runs Monday to Saturday, 1 = open. */
  hours: { label: string; days: number[]; time: string }[]
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  address: { lines: string[]; map: string }
}
