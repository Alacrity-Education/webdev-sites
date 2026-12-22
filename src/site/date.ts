/** The site's own data: circles, places, areas and news, read from content/*.json. */
import cercuriJson from '../../content/cercuri.json'
import domeniiJson from '../../content/domenii.json'
import locuriJson from '../../content/locuri.json'
import noutatiJson from '../../content/noutati.json'

/** One group's hours, "14:00" to "16:00". */
export type Interval = [string, string]
export type Cerc = {
  /** Number of the circle's page on the official site. */
  nr: number
  slug: string
  /** The name in the 2026-2027 offer. */
  nume: string
  loc: string
  /** Only the circles in Oradea are sorted into areas on the official site. */
  domeniu: string | null
  /** Hours from Monday to Friday; an empty day has no groups. */
  profesori: { profesor: string; orar: Interval[][] }[]
  rezumat: string
  descriere: string[]
  activitati: string[]
  varsta: string | null
  nota: string | null
  selectie: boolean
  medical: boolean
  /** Id in content/media. */
  foto: number | null
  /** What the official page does not say; shown as a placeholder. */
  lipsa?: string
}
export type Loc = { id: string; nume: string; titlu: string; adresa: string; telefon: string | null }
export type Stire = { id: string; data: string; titlu: string; text: string; sursa: string }

export const cercuri = cercuriJson as unknown as Cerc[]
export const domenii = domeniiJson as { id: string; nume: string }[]
export const locuri = locuriJson as Loc[]
export const cluburi = locuri.filter((l) => l.id !== 'oradea')
export const noutati = (noutatiJson as Stire[]).slice().sort((a, b) => b.data.localeCompare(a.data))

export const ZILE = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri']
export const paginaOficiala = (c: Cerc) => `https://www.palatulcopiilororadea.ro/index.php?page=cursuri&id_curs=${c.nr}`
export const profesorii = (c: Cerc) => c.profesori.map((p) => p.profesor).join(' și ')
export const tel = (nr: string) => `tel:+4${nr.replace(/ /g, '')}`

export const minute = (ora: string) => {
  const [h, m] = ora.split(':').map(Number)
  return h! * 60 + m!
}
const scurt = (ora: string) => ora.replace(':00', '')

/** "12–18" for the groups 12-14, 14-16 and 16-18; breaks stay visible: "12–14, 14:30–16:30". */
export const ore = (zi: Interval[]) => {
  const legate: Interval[] = []
  for (const [a, b] of zi) {
    const ultimul = legate.at(-1)
    if (ultimul && ultimul[1] === a) ultimul[1] = b
    else legate.push([a, b])
  }
  return legate.map(([a, b]) => `${scurt(a)}–${scurt(b)}`).join(', ')
}
