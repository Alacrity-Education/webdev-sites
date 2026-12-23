import type { Person } from '@/types'

export const DAYS = ['luni', 'marți', 'miercuri', 'joi', 'vineri']

/** ["8:00–13:00", "14:00–19:00", "8:00–13:00", "", ""] → "luni, miercuri 8:00–13:00; marți 14:00–19:00" */
export const weekInShort = (week: string[]) => {
  const groups = new Map<string, string[]>()
  week.forEach((h, i) => h && groups.set(h, [...(groups.get(h) ?? []), DAYS[i]!]))
  return [...groups].map(([h, days]) => `${days.length === 5 ? 'luni–vineri' : days.join(', ')} ${h}`).join('; ')
}
export const hoursOf = (p: Person) => p.hours ?? (p.week ? weekInShort(p.week) : '')
