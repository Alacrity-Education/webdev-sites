import data from './vehicles.json'

/** Vehicles as published on the official site on 22 December 2026. `source` is the official page of each. */
export type Category = 'atv' | 'utv' | 'xtv' | 'moto'
/** `v`: the version the price is for (homologation, equipment or colour). `vat`: 'inc' with VAT, 'ex' without. */
export type Price = { v: string; amount: number; vat: 'inc' | 'ex' }
export type Vehicle = {
  id: number
  cat: Category
  brand: string
  name: string
  slug: string
  year: number | null
  prices: Price[]
  /** The official page still prints this offer price under the struck-through usual one, after the offer's dates.
   *  Neither is presented as valid. `head`: the VAT basis the page's own title line gives for the offer price. */
  promo?: { amount: number; head: 'inc' | 'ex'; from: string; to: string }
  /** The price before the reduction, when the official page shows both. */
  was?: number
  warranty?: boolean
  rates?: boolean
  monthly?: number
  included?: string[]
  cooling: string[]
  specs: {
    cylinders?: number; fuel?: string; cc?: string; power?: string[]; drive?: string; size?: string; wheelbase?: string
    clearance?: string; seatHeight?: string; weight?: string; tank?: string; tow?: string; load?: string; seats?: string; tyres?: string
  }
  photo?: { src: string; w: number; h: number }
  source: string
}
export const vehicles = data as unknown as Vehicle[]
export const byCategory = (cat: Category) => vehicles.filter((v) => v.cat === cat)
export const fullName = (v: Vehicle) => `${v.brand} ${v.name}`
