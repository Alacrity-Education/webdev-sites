'use client'
import { useSyncExternalStore } from 'react'

/** The products a visitor picks for one order e-mail. Kept in this browser only. */
const KEY = 'eurosafetyinvest-lista'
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
    raw = JSON.stringify(next)
    localStorage.setItem(KEY, raw)
  } catch {
    // Nothing to do: see read().
  }
  listeners.forEach((l) => l())
}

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
