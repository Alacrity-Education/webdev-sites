import data from './routes.json'
import { destinations, nearby, stationOf } from './stations'

/** Stop lists copied from the official routes page, which gives no times. `raw` is the name exactly as printed there. */
export type Stop = { raw: string; town: string; place: string }
export type Direction = { from: string; to: string; stops: Stop[] }
export type Route = { slug: string; name: string; via: string; main: string[]; directions: Direction[] }

export const routes: Route[] = data

/** Remarks about single routes, shown under the stops. */
export const NOTES: Record<string, string[]> = {
  'horezu-timisoara': ['Pe site-ul oficial, la dus, opririle dintre Orșova și Belinț sunt scrise de două ori una după alta. Aici apar o singură dată.'],
  'craiova-timisoara': ['La întors, lista oficială nu cuprinde Motel Balota, Ghelmegioaia și Prunișor.'],
}

/** Lower case, without diacritics. */
export const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

const stopTowns = new Set(routes.flatMap((r) => r.directions.flatMap((d) => d.stops.map((s) => s.town))))
export const hasStops = (town: string) => stopTowns.has(town)
export const towns = [...new Set([...stopTowns, ...Object.values(destinations).flat(), ...nearby])].sort((a, b) => a.localeCompare(b, 'ro'))

/** Other ways to write a town: the older spelling with î, the printed name and common short names. */
const spellings = new Map(towns.map((t) => [t, new Set([plain(t), plain(t.replace(/â/g, 'î').replace(/Â/g, 'Î'))])]))
routes.forEach((r) => r.directions.forEach((d) => d.stops.forEach((s) => spellings.get(s.town)!.add(plain(s.raw.split(/[-–,(]/)[0]!)))))
Object.entries({ 'Râmnicu Vâlcea': ['valcea', 'rm vl', 'ramnicu valcea'], 'Drobeta-Turnu Severin': ['turnu severin', 'severin'], 'Târgu Jiu': ['tg jiu', 'targu jiu'], 'Câmpulung Muscel': ['campulung'] })
  .forEach(([t, all]) => all.forEach((a) => spellings.get(t)!.add(a)))
const spelled = (t: string, test: (s: string) => boolean) => [...spellings.get(t)!].some(test)

/** Towns meant by what was typed: the exact name, otherwise names (or later words) that start with it. */
export const matchTowns = (typed: string): string[] => {
  const q = plain(typed)
  if (!q) return []
  const exact = towns.filter((t) => spelled(t, (s) => s === q))
  if (exact.length) return exact
  return towns.filter((t) => spelled(t, (s) => s.startsWith(q) || s.includes(` ${q}`)))
}

/** Where to get on: the station with its address if one is published, otherwise the printed stop. */
export type Place = { text: string; dated: string }
export const boarding = (s: Stop): Place => {
  const st = stationOf(s.town)
  if (st) return { text: `${st.name}, ${st.address}`, dated: st.dated }
  return s.place
    ? { text: s.place, dated: 'pagină nedatată' }
    : { text: 'locul opririi nu este precizat', dated: '' }
}

export type Connection = { id: string; route: Route; from: Stop; to: Stop }

/** Direct services between two towns; with one town missing, everything that leaves or reaches the other. */
export const connections = (from: string[] | null, to: string[] | null): Connection[] =>
  routes.flatMap((route) =>
    route.directions.flatMap((d, n) => {
      const start = from ? d.stops.findIndex((s) => from.includes(s.town)) : 0
      if (start < 0) return []
      const last = d.stops.reduce((found, s, i) => (i > start && (!to || to.includes(s.town)) ? i : found), -1)
      if (last < 0 || d.stops[last]!.town === d.stops[start]!.town) return []
      return [{ id: `${route.slug}-${n}`, route, from: d.stops[start]!, to: d.stops[last]! }]
    }),
  )
