/**
 * The two scheduled routes of curse.html and the timetable printed there as a picture
 * (images/scan1.png, dated 01.01.2015). Times in red on the print run Monday to Friday: `week`.
 */
export type Run = { time: string; week?: boolean; note?: string }
export type Route = { slug: string; name: string; stops: string[]; directions: { from: string; runs: Run[] }[] }

const w = (time: string, note?: string): Run => ({ time, week: true, note })
const d = (time: string, note?: string): Run => ({ time, note })

export const TIMETABLE_DATE = '1\u00a0ianuarie\u00a02015'

export const routes: Route[] = [
  {
    slug: 'izvorul-rece',
    name: 'Râmnicu Vâlcea – Izvorul Rece',
    stops: ['Râmnicu Vâlcea', 'Băbeni', 'Galicea', 'Izvorul Rece (comuna Stoilești)'],
    directions: [
      {
        from: 'Râmnicu Vâlcea',
        runs: [d('6:50'), w('9:45'), d('11:15', 'nu circulă duminica'), w('13:00', 'până la Ivănești'), w('14:00'), d('15:00'), w('17:00'), d('19:00'), d('22:55')],
      },
      {
        from: 'Izvorul Rece',
        runs: [d('5:00'), w('6:10'), d('8:15', 'nu circulă duminica'), w('11:10'), d('12:50'), w('15:15'), d('16:50'), d('20:50')],
      },
    ],
  },
  {
    slug: 'obogeni',
    name: 'Râmnicu Vâlcea – Obogeni',
    stops: ['Râmnicu Vâlcea', 'Băbeni', 'Galicea', 'Obogeni (comuna Stoilești)'],
    directions: [
      { from: 'Râmnicu Vâlcea', runs: [d('7:00'), w('11:20'), d('15:00'), w('17:00'), d('19:00'), d('22:55')] },
      { from: 'Obogeni', runs: [d('5:15'), d('5:20', 'marcată „SAT”'), w('8:30'), d('13:00'), d('17:00'), d('21:00')] },
    ],
  },
]
