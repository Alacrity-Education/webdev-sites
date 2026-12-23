/** The holiday schedule on the official home page, read on 23 December 2026. */
export type Kind = 'normal' | 'livrari' | 'inchis'
export const LAST_DAY = '2027-01-08'
export const holidays: [string, Kind][] = [
  ['2026-12-24', 'livrari'],
  ['2026-12-25', 'inchis'],
  ['2026-12-28', 'normal'],
  ['2026-12-29', 'normal'],
  ['2026-12-30', 'livrari'],
  ['2026-12-31', 'inchis'],
  ['2027-01-04', 'normal'],
  ['2027-01-05', 'normal'],
  ['2027-01-08', 'inchis'],
]
export const kinds: Record<Kind, string> = {
  normal: 'program normal',
  livrari: 'doar livrări, fără ridicări',
  inchis: 'închis',
}
