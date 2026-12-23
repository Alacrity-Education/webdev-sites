import data from './routes.json'

/** Timetables copied from the official route pages. `raw` is the stop name exactly as printed there. */
export type Stop = { raw: string; town: string; place: string; key?: string; times: string[] }
export type Direction = { from: string; to: string; stops: Stop[] }
export type Route = { slug: string; name: string; source: string; directions: Direction[] }

export const routes: Route[] = data

/** Remarks about single timetables, shown under the tables. */
export const NOTES: Record<string, string[]> = {
  'berezeni-brasov-sibiu': [],
  'barlad-banca-viisoara': [
    'La întors, cursa 2: confirmați telefonic ora din stația Bârlad IRB (10:57).',
  ],
  'barlad-ciurestii-vechi': ['Cursa trece de două ori prin stația Bălăbănești Poliție, în fiecare sens.'],
  'barlad-murgeni-tupilati': ['Popeni apare de două ori: o dată între Zorleni și Bursuci, o dată între Găgești și Tupilați.'],
  'barlad-ranceni': ['La întors, prima coloană este cursa de la 13:50, a doua este cursa de la 06:45.'],
  'barlad-chetrosu': ['Orele sunt cele de plecare din capete. Pentru stațiile intermediare și ora de sosire, sunați la autogară.'],
  'barlad-galati': ['Orele sunt cele de plecare din Bârlad. Pentru întoarcerea din Galați și ora de sosire, sunați la autogară.'],
  'barlad-iasi': ['Orele sunt cele de plecare din Bârlad. Pentru întoarcerea din Iași și ora de sosire, sunați la autogară.'],
  'barlad-vaslui': [
    'Fiecare coloană arată orele de plecare din orașul respectiv.',
    'Cursele 1 și 2 au aceeași oră de plecare din Vaslui, 06:30. Confirmați telefonic.',
  ],
  'tulcea-constanta': [
    'Întrebați la telefon din ce autogară pleacă cursa de la 14:00, ce stații are și când se întoarce.',
  ],
}

export const stopKey = (s: Stop) => s.key ?? s.town
export const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** Lower case, without diacritics (both ş and ș). */
export const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

const keys = (d: Direction) => [...d.stops.map(stopKey), d.to]
export const towns = [...new Set(routes.flatMap((r) => r.directions.flatMap(keys)))].sort((a, b) => a.localeCompare(b, 'ro'))

/** Other ways to write a town: the older spelling with î ("Rînzești"; "rinzesti" without diacritics)
 *  and the name as the official timetable prints it ("RINZESTI", "STOIESESTI"). */
const spellings = new Map(towns.map((t) => [t, new Set([plain(t), plain(t.replace(/â/g, 'î').replace(/Â/g, 'Î'))])]))
routes.forEach((r) => r.directions.forEach((d) => d.stops.forEach((s) => {
  const printed = plain(s.raw.split(/[-–,]/)[0]!)
  if (printed !== 'autogara') spellings.get(stopKey(s))!.add(printed)
})))
const spelled = (t: string, test: (s: string) => boolean) => [...spellings.get(t)!].some(test)

/** Towns meant by what was typed: the exact name, otherwise names (or later words) that start with it. */
export const matchTowns = (typed: string): string[] => {
  const q = plain(typed)
  if (!q) return []
  const exact = towns.filter((t) => spelled(t, (s) => s === q))
  if (exact.length) return exact
  return towns.filter((t) => spelled(t, (s) => s.startsWith(q)) || plain(t.replace(/ \(.*/, '')).includes(` ${q}`))
}

export type Trip = { dep: string; arr: string | null }
export type Connection = { id: string; route: Route; from: Stop; to: string; toPlace: string; end: string; trips: Trip[] }

/** Direct services between two towns; with no destination, everything that leaves the first town;
 *  with no departure town, everything that reaches the second. */
export const connections = (from: string[] | null, to: string[] | null): Connection[] => {
  const found: Connection[] = []
  routes.forEach((route) =>
    route.directions.forEach((d, n) => {
      const { stops } = d
      // The destination is known from the route's name when the timetable prints only the departure.
      const known = stops.length > 1
      const start = from ? stops.findIndex((s) => from.includes(stopKey(s))) : 0
      if (start < 0) return
      const first = stops[start]!
      let end = -1
      for (let i = stops.length - 1; i > start; i--) {
        const k = stopKey(stops[i]!)
        if (to ? to.includes(k) : k !== stopKey(first)) { end = i; break }
      }
      if (end < 0 && (known || (to && !to.includes(d.to)))) return
      const last = end < 0 ? null : stops[end]!
      if (last && stopKey(last) === stopKey(first)) return
      found.push({
        id: `${route.slug}-${n}`,
        route,
        from: first,
        to: last ? stopKey(last) : d.to,
        toPlace: last?.place ?? '',
        end: d.to,
        trips: first.times
          .map((dep, i) => ({ dep, arr: last ? last.times[i]! : null }))
          .sort((a, b) => a.dep.localeCompare(b.dep)),
      })
    }),
  )
  return found
}
