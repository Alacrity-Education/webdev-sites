'use client'
import React, { useState } from 'react'

/** Copies a value; the text itself stays visible and selectable next to it. */
export function Copy({ value, what, labels = ['Copiază', 'Copiat'] }: { value: string; what: string; labels?: [string, string] }) {
  const [done, setDone] = useState(false)
  return (
    <button
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setDone(true)
          setTimeout(() => setDone(false), 2500)
        } catch {
          setDone(false)
        }
      }}
      type="button"
    >
      <span aria-live="polite">{done ? labels[1] : labels[0]}</span>
      <span className="vh"> {what}</span>
    </button>
  )
}
