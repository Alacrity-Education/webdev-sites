/** Shapes of the content files. Text fields accept the inline marks handled by
 *  <Rich>: [text](url), **bold**, {{placeholder}}. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  /** CSS object-position, for photos shown cropped. */
  focus?: string
  sizes?: { small?: { url: string; width: number; height: number } }
}
export type LinkItem = { label: string; href: string; note?: string }
export type NavGroup = { label: string; children: LinkItem[] }
export type NavItem = { label: string; href?: string; children?: (LinkItem | NavGroup)[] }
export type Nav = { items: NavItem[]; cta: LinkItem }
export type FooterDoc = { social: LinkItem[] }

export type Block = { blockType: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}

/** `group`: 'parc' for visitors, 'selectie' for the partner selection notices. */
export type NewsDoc = {
  id: number
  slug: string
  title: string
  date: string
  group: 'parc' | 'selectie'
  text: string[]
  source: string
  event?: { date: string; time?: string; place?: string }
}

export type Mark = { shape: 'cruce' | 'punct'; color: 'rosu' | 'albastru' | 'galben' }
export type Trail = {
  id: number
  key: string
  order: number
  name: string
  area: string
  mark: Mark
  length?: string
  time?: string
  sights: string[]
  rest?: string
  route?: string
  note?: string
  /** Drawn on the map: SVG path, units of 10 m. Missing when no map shows it. */
  path?: string
  /** Where its sign stands on the map, in the same units. */
  pin?: [number, number]
}
