export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number; height: number }[]
}
export type Photo = { image: Media; caption: string }
/** content/globals/contact.json */
export type Contact = {
  phone: string
  phoneHref: string
  phone2: string
  phone2Href: string
  email: string
  office: string[]
  seat: string[]
  company: string
  privacy: string
}
/** content/globals/parts.json: the published lists of gutter parts, one per material. */
export type Finish = { id: string; label: string }
/** `s` size, `l` length or kind, `w` developed width in cm, `d` downpipe in mm, `c` code per finish ("?" = ask by phone). */
export type PartRow = { s: string; l?: string; w?: number; d?: number; c: Record<string, string> }
/** `g`: r half-round gutter, b round downpipe, p rectangular, s special. `img`: file on vt-trading.ro, width, height. */
export type Part = { n: string; g: 'r' | 'b' | 'p' | 's'; rows: PartRow[]; img?: [string, number, number] }
export type PartList = { finishes: Finish[]; pieces: Part[] }
export type PartLists = Record<'cupru' | 'otel-prevopsit' | 'otel-inox', PartList>

export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; caption?: string; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
