'use client'
import React from 'react'
import { toggle, useRequest } from './request'

/** The sizes of one hand tool; a press puts the size in the request. */
export const Variants: React.FC<{ title: string; variants: string[] }> = ({ title, variants }) => {
  const picked = useRequest()
  if (variants.length === 1 && title.includes(variants[0]!)) {
    const on = picked.includes(title)
    return (
      <button aria-pressed={on} className="chip" onClick={() => toggle(title)} type="button">
        {on ? 'În cerere' : 'Adaugă în cerere'}
        <span className="sr">: {title}</span>
      </button>
    )
  }
  return (
    <div className="chips">
      {variants.map((v) => {
        const line = `${title}, ${v}`
        return (
          <button aria-label={line} aria-pressed={picked.includes(line)} className="chip" key={v} onClick={() => toggle(line)} type="button">
            {v}
          </button>
        )
      })}
    </div>
  )
}
