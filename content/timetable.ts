import { OFFICIAL } from './company'

/**
 * Town timetables, written out from the three pictures on libertrans.ro (page "Program").
 * An entry is a pair of times exactly as printed. "–7:30" has no first time in the original,
 * "16:30–" has no second one. "DAS" after an entry is printed there too, without an explanation.
 */
export type DayKey = 'lv' | 'sa' | 'du'
export type Line = { code: string; ends: [string, string]; runs: string[] }
export type Day = { key: DayKey; id: string; label: string; title: string; image: string; lines: Line[] }

/** Last-Modified of all three pictures; they carry no date of their own. */
export const FILE_DATE = '21 martie 2024'

const list = (s: string) => s.split(',').map((x) => x.trim())
const line = (code: string, a: string, b: string, runs: string): Line => ({ code, ends: [a, b], runs: list(runs) })
const P = '4 Pietre', F = 'Popa-Florea'
const image = (name: string) => `${OFFICIAL}images/libertrans-program-transport-${name}-giurgiu.jpg`

export const days: Day[] = [
  {
    key: 'lv', id: 'luni-vineri', label: 'Luni⁠–⁠vineri', title: 'Luni⁠–⁠vineri', image: image('local-luni-vineri'),
    lines: [
      line('T1', P, 'Port', '6:30–7:00, 7:30–8:00, 8:30–9:00, 9:30–10:00, 10:30–11:00, 11:30–12:00, 12:30–13:00, 14:30–15:00, 15:30–16:00, 16:30–17:00, 17:30–18:00, 18:30–19:00'),
      line('T2', 'Comat', 'CET', '5:55–6:25, 6:55–7:25, 7:55–8:25, 8:55–9:25, 9:55–10:25, 10:55–11:25, 11:55–12:25, 12:55–13:25, 15:30–16:00, 16:30–17:00, 17:30–18:00, 18:30–19:00'),
      line('T2', 'CET', 'Comat', '6:55–7:25, 7:55–8:25, 8:55–9:25, 9:55–10:25, 10:55–11:25, 11:55–12:25, 12:55–13:25, 13:55–14:25'),
      line('T3A', P, F, '6:00–6:30, 7:00–7:30, 8:00–8:30, 9:00–9:30, 10:00–10:30, 11:00–11:30, 12:00–12:30, 13:00–13:30, 14:00–14:30, 15:00–15:30, 16:00–16:30, 17:00–17:30, 18:00–18:30, 19:00–19:30'),
      line('T3B', P, F, '6:20–6:50, 7:20–7:50, 8:20–8:50, 9:20–9:50, 10:20–10:50, 11:20–11:50, 12:20–12:50, 13:20–13:50, 14:20–14:50, 15:20–15:50, 16:20–16:50, 17:20–17:50, 18:20–18:50, 19:20–19:50'),
      line('T3C', P, F, '6:40–7:10, 7:40–8:10, 8:40–9:10, 9:40–10:10, 10:40–11:10, 11:40–12:10, 12:40–13:10, 13:40–14:10, 14:40–15:10, 15:40–16:10, 16:40–17:10, 17:40–18:10, 18:40–19:10, 19:40–20:10'),
      line('T4', 'Penitenciar', 'DAS', '7:15–8:00 DAS, 8:30–9:00 DAS, 9:30–10:00, 10:30–11:00 DAS, 11:30–12:00, 12:30–13:00, 13:30–14:00 DAS, 15:30–16:00 DAS, 17:00–17:30'),
      line('T5', 'Kaufland', 'Drm. Fermei', '–7:30, 8:30–9:00, 9:30–10:00, 10:30–11:00, 11:30–12:00, 12:30–13:00, 13:30–14:00, 15:30–16:00, 16:30– DAS, 17:00–17:30'),
    ],
  },
  {
    key: 'sa', id: 'sambata', label: 'Sâmbătă și zile nelucrătoare', title: 'Sâmbătă și zilele de luni⁠–⁠vineri declarate nelucrătoare', image: image('sambata-zilele-nelucratoare'),
    lines: [
      line('T1', P, 'Port', '6:30–7:00, 7:30–8:00, 8:30–9:00, 9:30–10:00, 10:30–11:00, 11:30–12:00, 12:30–13:00, 13:30–14:00, 14:30–15:00'),
      line('T2', 'Comat', 'CET', '5:55–6:25, 6:55–7:25, 7:55–8:25, 8:55–9:25, 9:55–10:25, 10:55–11:25, 11:55–12:25, 12:55–13:25, 18:30–19:00'),
      line('T3A', P, F, '6:00–6:30, 7:00–7:30, 8:00–8:30, 9:00–9:30, 10:00–10:30, 11:00–11:30, 12:00–12:30, 13:00–13:30, 14:00–14:30, 15:00–15:30'),
      line('T3B', P, F, '6:20–6:50, 7:20–7:50, 8:20–8:50, 9:20–9:50, 10:20–10:50, 11:20–11:50, 12:20–12:50, 13:20–13:50, 14:20–14:50, 15:20–15:50'),
      line('T3C', P, F, '6:40–7:10, 7:40–8:10, 8:40–9:10, 9:40–10:10, 10:40–11:10, 11:40–12:10, 12:40–13:10, 13:40–14:10, 14:40–15:10, 15:40–16:10'),
      line('T4', 'Penitenciar', 'DAS', '7:15–8:00 DAS, 8:30–9:00 DAS, 9:30–10:00, 10:30–11:00 DAS, 11:30–12:00, 12:30–13:00, 13:30–14:00 DAS'),
      line('T5', 'Kaufland', 'Drm. Fermei', '–7:30, 8:30–9:00, 9:30–10:00, 10:30–11:00, 11:30–12:00, 12:30–13:00, 13:30–14:00'),
    ],
  },
  {
    key: 'du', id: 'duminica', label: 'Duminică', title: 'Duminică', image: image('local-duminica'),
    lines: [
      line('T1', P, 'Port', '6:30–7:00, 7:30–8:00, 8:30–9:00, 9:30–10:00, 10:30–11:00, 11:30–12:00, 12:30–13:00, 13:30–14:00, 14:30–15:00'),
      line('T2', 'Comat', 'CET', '5:55–6:25, 6:55–7:25, 7:55–8:25, 8:55–9:25, 9:55–10:25, 10:55–11:25, 11:55–12:25, 12:55–13:25, 18:30–19:00'),
      line('T3A', P, F, '6:00–6:30, 7:00–7:30, 8:00–8:30, 9:00–9:30, 10:00–10:30, 11:00–11:30, 12:00–12:30, 13:00–13:30'),
      line('T3B', P, F, '6:20–6:50, 7:20–7:50, 8:20–8:50, 9:20–9:50, 10:20–10:50, 11:20–11:50, 12:20–12:50, 13:20–13:50'),
      line('T3C', P, F, '6:40–7:10, 7:40–8:10, 8:40–9:10, 9:40–10:10, 10:40–11:10, 11:40–12:10, 12:40–13:10, 13:40–14:10'),
      line('T4', 'Penitenciar', 'DAS', '7:15–8:00 DAS, 8:30–9:00 DAS, 9:30–10:00, 10:30–11:00 DAS, 11:30–12:00, 12:30–13:00, 13:30–14:00 DAS'),
      line('T5', 'Kaufland', 'Drm. Fermei', '–7:30, 8:30–9:00, 9:30–10:00, 10:30–11:00, 11:30–12:00, 12:30–13:00, 13:30–14:00'),
    ],
  },
]

export type Run = { first: string; second: string; das: boolean }
export const run = (raw: string): Run => {
  const das = raw.endsWith(' DAS')
  const [first = '', second = ''] = raw.replace(' DAS', '').split('–')
  return { first, second, das }
}
