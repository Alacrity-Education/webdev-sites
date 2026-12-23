/** The battery list, one file per brand in content/catalog/. */
import type { Media } from '@/types'
import { data } from '.'

export type Use = 'auto' | 'camion' | 'moto' | 'motocultor' | 'stationare'
export type Battery = {
  name: string
  ah: number | null
  /** Shown instead of `ah` when the capacity is a range. */
  ahText?: string
  a?: number
  size?: string
  poles?: string
  /** Lei, as published; null when no price is published. */
  price: number | null
  use: Use
}
export type Range = { title: string; note?: string; photo?: Media; caption?: string; items: Battery[] }
export type Brand = { id: number; slug: string; name: string; href: string; ranges: Range[] }

export const getBrands = async () => (await data.find({ collection: 'catalog', sort: 'id', limit: 0, depth: 3 })).docs as unknown as Brand[]
