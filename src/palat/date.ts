/** The site's own data: circles, places, areas and news, read from content/*.json. */
import cercuriJson from '../../content/cercuri.json'
import domeniiJson from '../../content/domenii.json'
import locuriJson from '../../content/locuri.json'
import noutatiJson from '../../content/noutati.json'

export type Cerc = {
  slug: string
  nume: string
  /** The name in the official enrolment offer, which the form asks for word for word. */
  oferta: string
  domeniu: string
  loc: string
  profesor: string
  /** Key of a drawing in Desen.tsx. Circles with the same drawing are the same subject. */
  desen: string
  sursa: string | null
  varsta: string | null
  rezumat: string | null
  /** Empty when the official site has no description; the page then shows a placeholder. */
  descriere: string[]
  activitati: string[]
  nota: string | null
}
export type Loc = {
  id: string
  nume: string
  titlu: string
  rol: string
  adresa: string | null
  lat: number
  lon: number
  casa: string
  nota: string | null
}
export type Domeniu = { id: string; nume: string; culoare: string }
export type Stire = {
  slug: string
  titlu: string
  data: string
  domeniu: string
  desen: string
  rezumat: string
  text: string[]
  sursa: string
}

export const cercuri = cercuriJson as Cerc[]
export const locuri = locuriJson as Loc[]
export const domenii = domeniiJson as Domeniu[]
export const noutati = (noutatiJson as Stire[])
  .slice()
  .sort((a, b) => b.data.localeCompare(a.data))

export const culoareDomeniu = (id: string) => domenii.find((d) => d.id === id)?.culoare ?? 'albastru'
export const numeLoc = (id: string) => locuri.find((l) => l.id === id)?.nume ?? id

const LUNI = [
  'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
]
/** "2026-07-16" -> "16 iulie 2026" */
export const dataRo = (iso: string) => {
  const [an, luna, zi] = iso.split('-').map(Number)
  return `${zi} ${LUNI[luna - 1]} ${an}`
}
