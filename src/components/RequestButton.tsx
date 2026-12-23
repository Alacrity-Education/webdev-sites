'use client'
import React from 'react'
import { toggle, useRequest } from './request'

/** Puts a product in the visitor's request, or takes it out. `main` is the filled button beside a page title. */
export const RequestButton: React.FC<{ item: string; main?: boolean }> = ({ item, main }) => {
  const on = useRequest().includes(item)
  return (
    <button aria-pressed={on} className={main ? 'btn' : 'pick'} onClick={() => toggle(item)} type="button">
      <span className="pick-text">
        <span aria-hidden={on}>Adaugă în cerere</span>
        <span aria-hidden={!on}>Este în cerere</span>
      </span>
      <span className="sr">: {item}</span>
    </button>
  )
}
