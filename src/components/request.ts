'use client'
import { useSyncExternalStore } from 'react'

/** The equipment a visitor puts in one request, with quantities. Kept in this browser only. */
export type Item = { name: string; code?: string; price: number | string; qty: number }
const KEY = 'teraimpex-cerere'
const EMPTY: Item[] = []
let raw: string | null = null
let list = EMPTY
const listeners = new Set<() => void>()

export const same = (a: Pick<Item, 'name' | 'code'>, b: Pick<Item, 'name' | 'code'>) => a.name === b.name && a.code === b.code
const valid = (v: unknown): v is Item => {
  const i = v as Item
  return !!i && typeof i.name === 'string' && Number.isInteger(i.qty) && i.qty > 0 && ['number', 'string'].includes(typeof i.price)
}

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
      list = Array.isArray(v) ? v.filter(valid) : EMPTY
    } catch {
      list = EMPTY
    }
  }
  return list
}

const write = (next: Item[]) => {
  list = next
  try {
    raw = JSON.stringify(next)
    localStorage.setItem(KEY, raw)
  } catch {
    // Nothing to do: see read().
  }
  listeners.forEach((l) => l())
}

export const toggle = (item: Omit<Item, 'qty'>) =>
  write(read().some((i) => same(i, item)) ? read().filter((i) => !same(i, item)) : [...read(), { ...item, qty: 1 }])
export const setQty = (item: Item, qty: number) => write(read().map((i) => (same(i, item) ? { ...i, qty } : i)))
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
