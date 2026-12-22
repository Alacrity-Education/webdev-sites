import cercuriJson from '../../content/cercuri.json'
import cluburiJson from '../../content/cluburi.json'
import orarJson from '../../content/orar.json'

export type Grupa = {
  zi: number // 0 = luni
  g: string
  nivel: string // i, a, p
  varsta: string
  min: number | null
  max: number | null
  start: string
  end: string
  unde: string
  fel?: string
}
export type Orar = { loc: string; cerc: string; prof: string; grupe: Grupa[] }
export type Cerc = {
  slug: string
  nume: string
  domeniu: string
  varsta: number
  notaVarsta?: string
  faraOrar?: boolean
  text: string[]
}
export type CercClub = { slug: string; nume: string; varsta: number | null; notaVarsta?: string; text: string }
export type Club = { slug: string; nume: string; formular: string; spatii: string; cercuri: CercClub[] }

export const domenii = cercuriJson.domenii
export const cercuri = cercuriJson.cercuri as Cerc[]
export const cluburi = cluburiJson as Club[]
export const orar = orarJson as Orar[]

export const ZILE = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă']
export const ZILE_SCURT = ['L', 'Ma', 'Mi', 'J', 'V', 'S']
export const NIVEL: Record<string, string> = { i: 'începători', a: 'avansați', p: 'performanță' }

export const orarPentru = (loc: string, cerc: string) => orar.filter((o) => o.loc === loc && o.cerc === cerc)
export const minute = (h: string) => Number(h.split(':')[0]) * 60 + Number(h.split(':')[1])
export const profesor = (nume: string) => (nume.includes(' / ') ? `prof. ${nume.replace(' / ', ' și prof. ')}` : `prof. ${nume}`)

/** Every group with the circle and place it belongs to: what the finder and the timetable search. */
export type Rand = Grupa & { loc: string; locNume: string; cerc: string; nume: string; prof: string; url: string; deLa: number | null }
/** Whether a group suits an age. "preșcolar" or "primar" is a school level, so the circle's own minimum age counts too. */
export const potrivit = (r: Rand, ani: number) =>
  r.min === null ? (r.deLa ?? 0) <= ani : (/\d/.test(r.varsta) ? r.min : Math.max(r.min, r.deLa ?? 0)) <= ani && ani <= r.max!
export const randuri: Rand[] = orar.flatMap((o) => {
  const club = cluburi.find((c) => c.slug === o.loc)
  const c = club ? club.cercuri.find((x) => x.slug === o.cerc) : cercuri.find((x) => x.slug === o.cerc)
  if (!c) throw new Error(`content/orar.json: no circle "${o.cerc}" at "${o.loc}"`)
  return o.grupe.map((g) => ({
    ...g,
    loc: o.loc,
    locNume: club ? club.nume : 'Craiova',
    cerc: o.cerc,
    nume: c.nume,
    prof: o.prof,
    url: club ? `/cluburi/${club.slug}#${c.slug}` : `/cercuri/${c.slug}`,
    deLa: c.varsta,
  }))
})
