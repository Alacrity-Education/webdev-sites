import type { Court } from './content'

/** Lower case, no diacritics, hyphens as spaces. */
export const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-\s]+/g, ' ')
    .trim()

/** "Sângeorgiu" is also found as "Sîngeorgiu", the spelling of the official lists. */
const OTHER: Record<string, string> = { Sâncrăieni: 'Sâncăieni', 'Grebenișu de Câmpie': 'Grăbenișu de Câmpie' }
export const spellings = (name: string): string[] =>
  [name, OTHER[name]]
    .filter((n): n is string => !!n)
    .flatMap((n) => [fold(n), fold(n.replace(/(\p{L})â(?=\p{L})/gu, '$1î'))])

export type Place = { name: string; court: Court }

/** Localities that match: an exact name wins over names that only begin with the text. */
export const findPlaces = (courts: Court[], q: string): Place[] => {
  const f = fold(q)
  if (f.length < 2) return []
  const places = courts.flatMap((court) => [...court.towns, ...court.communes].map((name) => ({ name, court })))
  const exact = places.filter((p) => spellings(p.name).includes(f))
  if (exact.length) return exact
  return places.filter((p) => spellings(p.name).some((s) => ` ${s}`.includes(` ${f}`)))
}
