'use client'
import React from 'react'
import type { Product } from '@/types'
import { same, toggle, useRequest } from './request'

/** Puts a product in the visitor's request, or takes it out. */
export const RequestButton: React.FC<{ product: Product }> = ({ product: { name, code, price } }) => {
  const on = useRequest().some((i) => same(i, { name, code }))
  return (
    <button aria-pressed={on} className="pick" onClick={() => toggle({ name, code, price })} type="button">
      <span className="pick-text">
        <span aria-hidden={on}>Adaugă</span>
        <span aria-hidden={!on}>În cerere</span>
      </span>
      <span className="sr">: {name}</span>
    </button>
  )
}
