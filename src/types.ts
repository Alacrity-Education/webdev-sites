import type { Lang } from './i18n'

export type Media = { id: number; alt: string; altEn?: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  lang: Lang
  /** The same page in the other language. */
  pair: string
  parent?: { label: string; href: string }
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
type Values = (number | null)[] | null
export type Dim = 'wheelbase' | 'initial' | 'useful' | 'cargoL' | 'cargoW' | 'arches' | 'cargoH' | 'rearDoor' | 'sideDoor' | 'payload' | 'gvw' | 'length' | 'height'
export type Model = {
  brand: string
  slug: string
  name: string
  year: number
  drive: 'front' | 'rear' | 'both'
  rearDoors: '180' | 'hinged' | 'equal' | 'tailgate' | 'equalOrTailgate'
  unit: 'any' | 'electric' | 'cabin'
  axle: 'single' | 'twin' | null
} & Record<Dim, Values>
export type Brand = { slug: string; name: string }
