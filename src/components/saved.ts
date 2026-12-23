'use client'
import { useSyncExternalStore } from 'react'
import type { Listing } from '@/types'

/** Saved offers, kept in this browser only. */
const KEY = 'ieg-oferte-salvate'
const EVENT = 'ieg-saved'
const NONE: Listing[] = []
let raw: string | null = null
let list = NONE

const read = () => {
  let now: string | null = null
  try {
    now = localStorage.getItem(KEY)
  } catch {
    return list // storage is blocked: keep the list in memory
  }
  if (now !== raw) {
    raw = now
    try {
      const value: unknown = JSON.parse(now ?? '[]')
      list = Array.isArray(value) ? value : NONE
    } catch {
      list = NONE
    }
  }
  return list
}
const subscribe = (f: () => void) => {
  window.addEventListener(EVENT, f)
  window.addEventListener('storage', f)
  return () => {
    window.removeEventListener(EVENT, f)
    window.removeEventListener('storage', f)
  }
}
export const useSaved = () => useSyncExternalStore(subscribe, read, () => NONE)
export const toggleSaved = (offer: Listing) => {
  const now = read()
  list = now.some((o) => o.id === offer.id) ? now.filter((o) => o.id !== offer.id) : [...now, offer]
  try {
    raw = JSON.stringify(list)
    localStorage.setItem(KEY, raw)
  } catch {
    raw = null
  }
  window.dispatchEvent(new Event(EVENT))
}
