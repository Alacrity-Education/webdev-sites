export type Lang = 'ro' | 'hu'
export type Text = Record<Lang, string>
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; parent?: Action; actions?: Action[]; art?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** "home" for the front page of each language, otherwise the address without the language. */
  slug: string
  /** Address of the same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Size =
  | { kind: 'rect'; w: number; d: number; terrace?: number; terraceSize?: [number, number] }
  | { kind: 'hex' | 'oct'; l: number; d: number; area: number }
  | { kind: 'round'; d: number }
  | { kind: 'text'; text: string }
export type Model = { name: Text; new?: boolean; area?: number; sizes?: Size[] }
export type Promo = {
  name: Text
  use?: 'home' | 'holiday'
  area?: number
  old?: number
  promo?: number
  variants?: { d: number; old: number; promo: number }[]
  includes: Record<Lang, string[]>
}
export type Company = {
  name: Text
  address: Record<Lang, string[]>
  phone: string
  email: string
  facts: Record<Lang, { label: string; text: string }[]>
}
