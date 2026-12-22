import type { Category, Performance, Show } from './data'

export const CATEGORIES: Record<Category, { label: string; title: string; path: string | null }> = {
  'sala-mare': { label: 'sala mare', title: 'Spectacole pentru copii, sala mare', path: '/repertoriu/sala-mare' },
  'sala-mica': { label: 'sala mică', title: 'Spectacole pentru copii, sala mică', path: '/repertoriu/sala-mica' },
  tineret: { label: 'pentru tineret', title: 'Spectacole pentru tineret', path: '/repertoriu/tineret' },
  alte: { label: 'alte spații', title: 'În alte spații', path: null },
}

export const durationOf = (s: Pick<Show, 'minutes' | 'duration'>): string | null => {
  if (s.duration) return s.duration
  if (!s.minutes) return null
  const h = Math.floor(s.minutes / 60)
  const m = s.minutes % 60
  if (s.minutes < 75) return `${s.minutes} de minute`
  return m ? `${h} h ${m} min` : `${h} h`
}
export const placeOf = (s: Pick<Show, 'place' | 'category'>): string | null =>
  s.place ?? (s.category === 'alte' ? null : CATEGORIES[s.category].label)

/** What a card needs, so the whole text does not travel to the browser. */
export type Card = { slug: string; title: string; category: Category; place: string | null; age: string | null; from: number | null; duration: string | null; photo: Show['photo'] }
export const toCard = (s: Show): Card => ({
  slug: s.slug,
  title: s.title,
  category: s.category,
  place: placeOf(s),
  age: s.age,
  from: s.age ? parseInt(s.age, 10) : null,
  duration: durationOf(s),
  photo: s.photo,
})
export type Row = Performance & { card: Card }
export const toRows = (events: Performance[], shows: Show[]): Row[] =>
  events.map((e) => {
    const s = shows.find((x) => x.slug === e.show)
    if (!s) throw new Error(`content/globals/program.json: no show "${e.show}"`)
    return { ...e, card: toCard(s) }
  })
