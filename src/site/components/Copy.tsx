'use client'
import React, { useState } from 'react'

/** Copies a value; the text itself stays visible and selectable next to it. */
export function Copy({ value, what }: { value: string; what: string }) {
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
      <span aria-live="polite">{done ? 'Copiat' : 'Copiază'}</span>
      <span className="vh"> {what}</span>
    </button>
  )
}
