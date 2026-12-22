export type Media = {
  id: number
  alt: string
  /** Used on English pages */
  altEn?: string
  url: string
  width: number
  height: number
  credit?: string
  source?: string
  sizes?: Record<string, { url: string; width: number; height: number }>
}

export type Shape = 'triunghi' | 'cruce' | 'punct' | 'banda'
export type Colour = 'albastru' | 'rosu' | 'galben'
export type WaymarkData = { shape: Shape; colour: Colour }

export type Trail = {
  id: number
  number: number
  title: string
  area: string
  from: string
  to: string
  via: string[]
  waymark: WaymarkData
  difficulty: string
  summer: string
  winter: string
  /** ok: a winter time is published; partial: part of it is closed or advised against; no: all of it */
  winterKind: 'ok' | 'partial' | 'no'
  shelter: string[]
  water: string[]
  summary: string[]
  lengthKm: number
  startAlt: number
  endAlt: number
  maxAlt: number
  ascent: number
  descent: number
  source: string
  path: string
  label: [number, number]
}

export type MapPlace = { name: string; x: number; y: number; side: 'start' | 'end' | 'above' | 'below'; kind: string }
export type VillageLoop = {
  name: string
  symbol: 'ghinda' | 'mar' | 'bufnita'
  colour: string
  difficulty: string
  path: string
}
export type TrailMapData = {
  viewBox: [number, number]
  unitsPerKm: number
  places: MapPlace[]
  village: { viewBox: [number, number]; unitsPerKm: number; loops: VillageLoop[] }
}

export type Action = { label: string; href: string }
export type Hero = {
  type: 'home' | 'photo' | 'plain'
  title: string
  lead?: string
  image?: Media
  focus?: string
  actions?: Action[]
}

/** A block: `blockType` picks the component in src/blocks/RenderBlocks.tsx, the rest are its props. */
export type Block = { blockType: string } & Record<string, unknown>

export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string; image?: Media }
}

export type Post = {
  id: number
  slug: string
  title: string
  kind: 'noutate' | 'eveniment'
  /** Sort key, YYYY-MM or YYYY-MM-DD */
  date: string
  /** As shown: "decembrie 2026" when the source gives only the month */
  dateLabel: string
  excerpt: string
  image?: Media
  facts?: { label: string; value: string }[]
  body: string[]
  source: { label: string; href: string }
}
