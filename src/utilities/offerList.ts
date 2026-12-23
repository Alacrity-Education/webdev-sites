import { useSyncExternalStore } from 'react'

/** The products a visitor adds to the request, kept in this browser tab only. `q`: size and quantity, in the visitor's words. */
export type Line = { name: string; options?: string; q: string }
const KEY = 'cerere-oferta'
const NONE: Line[] = []
const listeners = new Set<() => void>()
let list: Line[] | undefined

const read = () => {
  if (list) return list
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? '[]')
    list = Array.isArray(saved) ? saved.filter((x) => typeof x?.name === 'string' && typeof x?.q === 'string') : NONE
  } catch {
    list = NONE
  }
  return list
}
const write = (next: Line[]) => {
  list = next
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next))
  } catch {} // storage switched off: the list lasts until the page is left
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}
type Item = { name: string; options?: string }
export const same = (a: Item, b: Item) => a.name === b.name && a.options === b.options

export const toggle = (p: Item) =>
  write(read().some((l) => same(l, p)) ? read().filter((l) => !same(l, p)) : [...read(), { name: p.name, options: p.options, q: '' }])
export const setQuantity = (p: Item, q: string) => write(read().map((l) => (same(l, p) ? { ...l, q } : l)))
export const empty = () => write(NONE)
export const useOfferList = () => useSyncExternalStore(subscribe, read, () => NONE)
/** "un produs", "5 produse", "23 de produse" */
export const counted = (n: number) => (n === 1 ? 'un produs' : `${n}${n % 100 >= 20 || (n > 0 && n % 100 === 0) ? ' de' : ''} produse`)
