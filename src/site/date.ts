import hotarariJson from '../../content/hotarari.json'
import loturiJson from '../../content/loturi.json'

export type Tarif = { reciclabile: string; rezidual: string; incorect: string }
export type Lot = {
  nr: number
  contract: string
  zone: { nr: number; nume: string; localitati: { nume: string; urban: boolean }[] }[]
  hotarare: { nr: number; url: string }
  urban: Tarif
  rural: Tarif
  firme: Tarif
  h2027: { nr: number; url: string }
  /** urban recyclable, urban residual, rural recyclable, rural residual; lei per tonne */
  t2027: string[]
  /** the same four, lei per person per month; decision 7 (lot 1) gives none */
  p2027?: string[]
}
export type Hotarare = { nr: number; data: string; tema: 'tarife' | 'buget' | 'contracte' | 'organizare'; titlu: string; url: string }

/** The three contract areas with their towns and the tariffs approved on 19 February 2026. */
export const loturi = loturiJson as Lot[]
/** Decisions of the General Assembly, newest first. */
export const hotarari = hotarariJson as Hotarare[]

export const simplu = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
