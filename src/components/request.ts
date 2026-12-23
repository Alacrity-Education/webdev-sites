'use client'
import { useSyncExternalStore } from 'react'

/** The products a visitor picks for one e-mail. Kept in this browser only. */
const KEY = 'emsar-cerere'
const EMPTY: string[] = []
let raw: string | null = null
let list = EMPTY
const listeners = new Set<() => void>()

const read = () => {
  let now: string | null = null
  try {
    now = localStorage.getItem(KEY)
  } catch {
    return list // storage switched off: the list lives as long as the page
  }
  if (now !== raw) {
    raw = now
    try {
      const v: unknown = JSON.parse(now ?? '[]')
      list = Array.isArray(v) ? v.filter((x) => typeof x === 'string') : EMPTY
    } catch {
      list = EMPTY
    }
  }
  return list
}

const write = (next: string[]) => {
  list = next
  try {
    const text = JSON.stringify(next)
    localStorage.setItem(KEY, text)
    raw = text
  } catch {
    // Nothing to do: see read().
  }
  listeners.forEach((l) => l())
}

export const add = (item: string) => write(read().includes(item) ? read() : [...read(), item])
export const toggle = (item: string) => write(read().includes(item) ? read().filter((i) => i !== item) : [...read(), item])
export const clear = () => write(EMPTY)

const subscribe = (l: () => void) => {
  listeners.add(l)
  window.addEventListener('storage', l)
  return () => {
    listeners.delete(l)
    window.removeEventListener('storage', l)
  }
}
export const useRequest = () => useSyncExternalStore(subscribe, read, () => EMPTY)

/** "Un produs", "3 produse", "24 de produse". */
export const products = (n: number) => (n === 1 ? 'Un produs' : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} produse`)
