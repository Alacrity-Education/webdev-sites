/**
 * "GRAFIC CIRCULATIE" on alitrans.ro/transport_local.html, read on 22 December 2026.
 * Every pair is one trip: departure, arrival. The pairs are the official ones; only their order changed,
 * so that the day starts with the first trip.
 */
export type Trip = { from: string; to: string; odd?: boolean }
export type Route = { slug: string; code: string; town: string; out: Trip[]; back: Trip[] }

const trips = (list: string): Trip[] =>
  list.split(' ').map((t) => {
    const [from, to] = t.replace('*', '').split('-')
    return { from, to, odd: t.endsWith('*') || undefined }
  })

export const routes: Route[] = [
  { slug: 'ciocanesti', code: '006', town: 'Ciocănești', out: trips('17:00-17:50'), back: trips('05:40-06:30') },
  {
    slug: 'ulmu',
    code: '007',
    town: 'Ulmu',
    out: trips('08:00-09:20 10:20-11:40 12:20-13:40 16:00-17:20 18:00-19:20'),
    back: trips('06:00-07:20 10:00-11:20 12:30-13:50 14:30-18:00* 18:00-19:20'),
  },
  {
    slug: 'borcea',
    code: '012',
    town: 'Borcea',
    out: trips('05:30-06:30 16:40-17:40 19:30-20:30'),
    back: trips('06:45-07:45 18:00-19:00 20:40-21:40'),
  },
  {
    slug: 'jegalia',
    code: '013',
    town: 'Jegălia',
    out: trips('07:15-08:05 11:50-12:40 18:00-18:50'),
    back: trips('06:00-06:50 08:10-09:00 13:00-13:50'),
  },
  {
    slug: 'fetesti',
    code: '2217',
    town: 'Fetești',
    out: trips('07:15-08:52 09:20-11:00 11:15-12:52 13:00-14:37 14:00-15:37'),
    back: trips('11:00-12:37 12:30-14:10 14:15-15:52 16:15-17:52 17:15-18:52'),
  },
]
