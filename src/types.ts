export type Action = { label: string; href: string }
export type Photo = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  /** The document or page the picture comes from. */
  source?: string
  variants?: { url: string; width: number }[]
}
export type Hero = { title: string; lead?: string; actions?: Action[]; photo?: Photo; caption?: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/firm.json: every fact that belongs to the company as a whole. */
export type Firm = {
  name: string
  legalName: string
  slogan: string
  cui: string
  register: string
  official: { url: string; label: string }
  /** When the official pages were last read. */
  checked: string
  /** One number in each field, as people read it. {{contact.tel}} and {{contact.tel2}} are worked out in src/data/site.ts. */
  contact: { phone: string; phone2: string; email: string }
  map: string
  /** The place where people come: the work point. */
  address: string[]
  /** Registered office. */
  seat: string[]
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}

/** content/globals/courses.json */
export type Course = { name: string; note?: string }
export type Domain = { id: string; title: string; courses: Course[] }

/** content/globals/events.json, newest first. */
export type Doc = { label: string; href: string; type: string; size?: string }
export type Event = { id: string; date: string; project: 'profesionex' | 'pocu'; title: string; text: string; docs?: Doc[] }
