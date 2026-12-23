'use client'
import React from 'react'
import { toggle, useRequest } from './request'

/** Puts a product in the visitor's request, or takes it out. */
export const RequestButton: React.FC<{ item: string }> = ({ item }) => {
  const on = useRequest().includes(item)
  return (
    <button aria-pressed={on} className="pick" onClick={() => toggle(item)} type="button">
      <span className="pick-text">
        <span aria-hidden={on}>Adăugați</span>
        <span aria-hidden={!on}>În cerere</span>
      </span>
      <span className="sr">: {item}</span>
    </button>
  )
}

/** One length in a grid of lengths: the whole cell is the button. */
export const SizeButton: React.FC<{ item: string; children: React.ReactNode }> = ({ item, children }) => {
  const on = useRequest().includes(item)
  return (
    <button aria-pressed={on} className="size" onClick={() => toggle(item)} type="button">
      {children}
    </button>
  )
}
