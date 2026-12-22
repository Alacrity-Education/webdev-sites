import cercuriJson from '../../content/cercuri.json'
import domeniiJson from '../../content/domenii.json'
import locuriJson from '../../content/locuri.json'

export type Cerc = {
  slug: string
  loc: string
  /** As written in the 2026-2027 enrolment form, because parents tick this name. */
  nume: string
  domeniu: string
  prof: string | null
  /** Path of the club's page on the official site; null when it has none. */
  oficial: string | null
  varsta?: string
  motto?: string
  text: string[]
  liste?: { titlu: string; linii: string[] }[]
  poze?: number[]
  nota?: string
}
export type Loc = {
  id: string
  nume: string
  la: string
  adresa: string
  cladire: string
  formular: string
  fisa: string
  lipsa?: string
}

/** The five online forms stopped taking answers; checked on 22 December 2026. Set to true when they reopen. */
export const formulareOnlineDeschise: boolean = false

export const cercuri = cercuriJson as Cerc[]
export const locuri = locuriJson as Loc[]
export const domenii = domeniiJson as { id: string; nume: string }[]
export const adresaCerc = (c: Pick<Cerc, 'loc' | 'slug'>) => `/cercuri/${c.loc}/${c.slug}`
export const numara = (n: number) => (n === 1 ? 'un cerc' : `${n}${n >= 20 ? ' de' : ''} cercuri`)
export const harta = (l: Loc) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.adresa}, ${l.nume}, Hunedoara`)}`
