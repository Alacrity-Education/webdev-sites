'use client'
import React from 'react'
import { toggle, useRequest } from './request'

/** Puts a product in the visitor's order list, or takes it out. */
export const RequestButton: React.FC<{ item: string }> = ({ item }) => {
  const on = useRequest().includes(item)
  return (
    <button aria-pressed={on} className="pick" onClick={() => toggle(item)} type="button">
      <span className="pick-text">
        <span aria-hidden={on}>Adaugă în listă</span>
        <span aria-hidden={!on}>În listă</span>
      </span>
      <span className="sr">: {item}</span>
    </button>
  )
}
