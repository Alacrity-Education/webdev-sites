import { OFFICIAL, PHONE, PHONE_ROUTES } from './company'

export type DayKey = 'lv' | 's' | 'd'
export const DAY_NAMES: Record<DayKey, string> = { lv: 'Luni–vineri', s: 'Sâmbătă', d: 'Duminică' }
export const DAY_KEYS = Object.keys(DAY_NAMES) as DayKey[]

/** One line of the published table: a time for each town, or null where the cell is empty. */
export type Row = (string | null)[]
export type Route = {
  slug: string
  name: string
  /** The other end, for lists that start from Satu Mare. */
  to: string
  towns: string[]
  days: Partial<Record<DayKey, Row[]>>
  school?: boolean
  source: string
  /** When the official page was last changed. The tables themselves have no date. */
  changed: string
  phones: string[]
  notes: string[]
  /** Shown under the name in the lists of departures from Satu Mare. */
  short?: string
}

const rows = (text: string): Row[] =>
  text.trim().split('\n').map((l) => l.trim().split(/\s+/).map((t) => (t === '-' ? null : t)))

const BOTH = [PHONE, PHONE_ROUTES]

/** The five timetables of the official site, in its order, copied from the pictures on each route page. */
export const routes: Route[] = [
  {
    slug: 'satu-mare-tarna-mare',
    name: 'Satu Mare – Tarna Mare',
    to: 'Tarna Mare',
    towns: ['Satu Mare', 'Tarna Mare'],
    days: { lv: rows(`
      -     06:30
      11:50 13:00
      15:00 16:15
      17:30 -`) },
    source: `${OFFICIAL}hrip.html`,
    changed: '4 octombrie 2013',
    phones: BOTH,
    notes: [],
  },
  {
    slug: 'satu-mare-culciu-mare',
    short: 'ruta Apateu – Corod – Culciu Mare',
    name: 'Satu Mare – Culciu Mare',
    to: 'Culciu Mare',
    towns: ['Satu Mare', 'Culciu Mare'],
    days: {
      lv: rows(`
        06:15 05:25
        07:35 06:45
        10:55 08:35
        12:30 11:40
        14:00 13:10
        15:30 15:00
        17:00 16:15
        18:30 17:40
        20:00 19:10
        21:10 21:50
        23:25 -`),
      s: rows(`
        06:30 05:45
        07:50 07:10
        13:30 14:10
        15:50 16:30
        18:20 -`),
      d: rows(`
        06:30 07:10
        07:50 14:10
        13:30 16:30
        15:50 -
        18:20 -`),
    },
    source: `${OFFICIAL}culciu.html`,
    changed: '22 noiembrie 2022',
    phones: BOTH,
    notes: ['Titlul paginii oficiale este „Satu Mare – Apateu – Corod – Culciu Mare”. Orele din Apateu și din Corod nu sunt publicate pentru această rută.'],
  },
  {
    slug: 'satu-mare-apateu',
    name: 'Satu Mare – Apateu',
    to: 'Apateu',
    towns: ['Satu Mare', 'Apateu'],
    days: { lv: rows(`
      -     05:35
      06:15 06:50
      13:10 14:00
      14:30 15:10
      15:45 -`) },
    school: true,
    source: `${OFFICIAL}apateu.html`,
    changed: '22 noiembrie 2022',
    phones: BOTH,
    notes: ['Apateu apare și în titlul rutei Satu Mare – Culciu Mare, care are ore și sâmbăta și duminica. Întrebați la telefon dacă acele curse opresc în Apateu.'],
  },
  {
    slug: 'satu-mare-porumbesti',
    short: 'la Porumbești sunt publicate mai puține ore',
    name: 'Satu Mare – Halmeu – Porumbești',
    to: 'Halmeu, Porumbești',
    towns: ['Satu Mare', 'Halmeu', 'Porumbești'],
    days: {
      lv: rows(`
        05:00 05:50 -
        06:00 06:50 06:45
        07:00 07:50 -
        08:00 08:50 -
        09:00 09:50 -
        10:00 10:50 10:45
        11:00 11:50 -
        12:00 12:50 12:45
        13:00 13:50 -
        14:00 14:50 14:45
        15:00 15:50 -
        16:00 16:50 16:45
        17:00 17:50 -
        18:00 18:50 18:45
        19:00 19:50 -
        20:00 20:50 -`),
      s: rows(`
        05:00 05:50 -
        07:00 07:50 07:45
        09:00 09:50 -
        11:00 11:50 -
        13:00 13:50 13:45
        15:00 15:50 15:45
        17:00 17:50 -
        19:00 19:50 -`),
      d: rows(`
        07:00 07:50 07:45
        09:00 09:50 -
        13:00 13:50 -
        15:00 15:50 15:45
        17:00 17:50 17:45
        19:00 19:50 -`),
    },
    source: `${OFFICIAL}porumb.html`,
    changed: '22 noiembrie 2022',
    phones: BOTH,
    notes: [
      'La Porumbești sunt mai puține ore decât la Halmeu. Întrebați la telefon care curse ajung până acolo.',
      'Pagina Servicii a site-ului oficial scrie „16 curse pe zi” între Satu Mare și Halmeu, între 5:00 și 21:00. În acest tabel, 16 ore apar numai de luni până vineri, ultima la 20:50.',
    ],
  },
  {
    slug: 'satu-mare-turt-gherta-mica',
    name: 'Satu Mare – Turț – Gherța Mică',
    to: 'Turț, Gherța Mică',
    towns: ['Satu Mare', 'Gherța Mică'],
    days: { lv: rows(`
      07:00 07:30
      10:30 08:30
      11:30 12:00
      13:50 12:55
      14:30 15:00
      17:30 16:00`) },
    source: `${OFFICIAL}gherta.html`,
    changed: '4 octombrie 2013',
    phones: [PHONE_ROUTES],
    notes: ['Orele din Turț nu sunt publicate.'],
  },
]

export const timesFrom = (r: Route, town: string, day: DayKey): string[] => {
  const i = r.towns.indexOf(town)
  return (r.days[day] ?? []).map((row) => row[i]).filter((t): t is string => !!t)
}
