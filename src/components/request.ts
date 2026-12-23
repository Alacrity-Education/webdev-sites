'use client'
import { useSyncExternalStore } from 'react'

/** The visitor's list of models, kept in their own browser and sent by e-mail from their own mail program. */
export type Line = { id: string; label: string; photo: string; qty: number }

const KEY = 'tunef-cerere'
const NONE: Line[] = []
let lines: Line[] | null = null
const listeners = new Set<() => void>()

const isLine = (l: unknown): l is Line => {
  const o = l as Line
  return !!o && typeof o.id === 'string' && typeof o.label === 'string' && typeof o.photo === 'string' && Number.isInteger(o.qty) && o.qty > 0
}
const read = (): Line[] => {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(v) ? v.filter(isLine) : NONE
  } catch {
    return NONE
  }
}
const current = () => (lines ??= read())
const save = (next: Line[]) => {
  lines = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Private mode: the list then lasts until the page is closed.
  }
  listeners.forEach((f) => f())
}
const subscribe = (f: () => void) => {
  const other = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return
    lines = read()
    f()
  }
  listeners.add(f)
  window.addEventListener('storage', other)
  return () => {
    listeners.delete(f)
    window.removeEventListener('storage', other)
  }
}

export const useRequest = () => useSyncExternalStore(subscribe, current, () => NONE)
export const toggle = (l: Omit<Line, 'qty'>) =>
  save(current().some((x) => x.id === l.id) ? current().filter((x) => x.id !== l.id) : [...current(), { ...l, qty: 1 }])
export const setQty = (id: string, qty: number) => save(current().map((l) => (l.id === id ? { ...l, qty } : l)))
export const remove = (id: string) => save(current().filter((l) => l.id !== id))
export const clear = () => save([])
