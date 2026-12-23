import type { Deal, Listing } from '@/types'

/** What a visitor asked for, as typed. Empty means no limit. */
export type Filters = { zona: string; camere: string; pret: string; mp: string }
export const NO_FILTERS: Filters = { zona: '', camere: '', pret: '', mp: '' }
const KEYS = Object.keys(NO_FILTERS) as (keyof Filters)[]

/** "150.000", "150 000" and "150000 €" are the same number. */
export const number = (s: string) => Number(s.replace(/\D/g, ''))

export const readFilters = (search: string): Filters => {
  const q = new URLSearchParams(search)
  return Object.fromEntries(KEYS.map((k) => [k, q.get(k) ?? ''])) as Filters
}
export const writeFilters = (f: Filters) => {
  const q = new URLSearchParams(KEYS.filter((k) => f[k].trim()).map((k) => [k, f[k].trim()]))
  return q.size ? `?${q}` : ''
}

/** Rooms: the exact number for flats, at least so many for houses. */
export const roomChoices = (kind: string): [string, string][] | null =>
  kind === 'apartament'
    ? [['1', 'Garsonieră'], ['2', '2 camere'], ['3', '3 camere'], ['4', '4 camere'], ['min5', '5 sau mai multe']]
    : kind === 'casa_vila'
      ? [['min3', 'cel puțin 3'], ['min5', 'cel puțin 5'], ['min7', 'cel puțin 7'], ['min10', 'cel puțin 10']]
      : null

export const fits = (o: Listing, f: Filters, deal?: Deal) => {
  if (f.zona && o.z !== f.zona) return false
  if (f.camere) {
    const n = number(f.camere)
    if (f.camere.startsWith('min') ? (o.c ?? 0) < n : o.c !== n) return false
  }
  const max = number(f.pret)
  if (max) {
    const price = deal === 'i' ? o.r : deal === 'v' ? o.s : (o.s ?? o.r)
    if (!price || price > max) return false
  }
  const min = number(f.mp)
  return !min || (o.m ?? 0) >= min
}

export const zonesOf = (all: Listing[]): [string, number][] => {
  const count = new Map<string, number>()
  for (const { z } of all) if (z) count.set(z, (count.get(z) ?? 0) + 1)
  return [...count].sort(([a], [b]) => a.localeCompare(b, 'ro', { numeric: true }))
}
