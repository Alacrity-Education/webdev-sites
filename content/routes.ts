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
    'La întors, cursa 2, ora publicată pentru Bârlad IRB (10:57) este după sosirea la autogară (10:05). Am copiat-o ca în original; confirmați-o telefonic.',
    'Pe site-ul oficial, stația Stoișești apare ca „STOIESESTI”.',
  ],
  'barlad-ciurestii-vechi': ['Stația Bălăbănești Poliție apare de două ori în fiecare sens, ca în orarul original.'],
  'barlad-murgeni-tupilati': ['Popeni apare de două ori: o dată între Zorleni și Bursuci, o dată între Găgești și Tupilați.'],
  'barlad-ranceni': ['La întors, cursele sunt în ordinea din orarul original: întâi cea de la 13:50, apoi cea de la 06:45.'],
  'barlad-chetrosu': ['Sunt publicate doar orele de plecare din capete, fără stații intermediare și ore de sosire.'],
  'barlad-galati': ['Sunt publicate doar plecările din Bârlad. Pentru întoarcerea din Galați și ora de sosire, sunați la autogară.'],
  'barlad-iasi': ['Sunt publicate doar plecările din Bârlad. Pentru întoarcerea din Iași și ora de sosire, sunați la autogară.'],
  'barlad-vaslui': [
    'Orarul original are câte o coloană pentru fiecare oraș; le-am citit ca ore de plecare din orașul respectiv.',
    'Pentru cursele 1 și 2 este publicată aceeași oră din Vaslui, 06:30. Confirmați telefonic.',
  ],
  'tulcea-constanta': [
    'Orarul original are un singur rând, „AUTOGARA 14:00”: nu spune din ce autogară, nu are stații și nici cursă de întoarcere. Confirmați telefonic înainte de drum.',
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
