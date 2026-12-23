import { useSyncExternalStore } from 'react'

/** The products a visitor has ticked, kept in this browser tab only. They fill the e-mail asking for an offer. */
const KEY = 'lista-oferta'
const NONE: string[] = []
const listeners = new Set<() => void>()
let list: string[] | undefined

const read = () => {
  if (list) return list
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? '[]')
    list = Array.isArray(saved) ? saved.filter((x) => typeof x === 'string') : NONE
  } catch {
    list = NONE
  }
  return list
}
const write = (next: string[]) => {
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

export const toggle = (name: string) => write(read().includes(name) ? read().filter((n) => n !== name) : [...read(), name])
export const empty = () => write(NONE)
export const useOfferList = () => useSyncExternalStore(subscribe, read, () => NONE)
