import deciziiJson from '../../content/decizii.json'
import galerieJson from '../../content/galerie.json'
import hotarariJson from '../../content/hotarari.json'
import zoneJson from '../../content/zone.json'

/** A collection zone from the 2017 regulation, with the stations its waste goes to. */
export type Zona = {
  nr: number
  nume: string
  reciclabile: string
  reziduale: string
  localitati: { nume: string; urban: boolean }[]
}
export type Tema = 'tarife' | 'buget' | 'contracte' | 'organizare'
/** One meeting. `url` is null when the document is only listed in the official site's Documents section. */
export type Sedinta = { data: string; url: string | null; acte: { nr: number; tema: Tema; titlu: string }[] }
export type Album = { id: string; titlu: string; text: string; poze: { url: string; w: number; h: number; alt: string }[] }

export const zone = zoneJson as Zona[]
/** Newest first, both lists. */
export const hotarari = hotarariJson as Sedinta[]
export const decizii = deciziiJson as Sedinta[]
export const galerie = galerieJson as Album[]

export const simplu = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

/** "o hotărâre", "7 hotărâri", "25 de hotărâri" */
export const numar = (n: number, unu: string, multe: string) =>
  n === 1 ? unu : `${n}${n === 0 || (n % 100 > 0 && n % 100 < 20) ? '' : ' de'} ${multe}`
