'use client'
import React from 'react'
import { toggle, useOrder } from './order'

/** Puts a product in the visitor's order, or takes it out. */
export const OrderButton: React.FC<{ item: string; big?: boolean }> = ({ item, big }) => {
  const on = useOrder().includes(item)
  return (
    <button aria-pressed={on} className={big ? 'btn pick' : 'pick'} onClick={() => toggle(item)} type="button">
      <span className="pick-text">
        <span aria-hidden={on}>{big ? 'Adaugă în comandă' : 'Adaugă'}</span>
        <span aria-hidden={!on}>În comandă</span>
      </span>
      <span className="sr">: {item}</span>
    </button>
  )
}
