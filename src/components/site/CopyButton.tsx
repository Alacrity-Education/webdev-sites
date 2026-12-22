'use client'
import React, { useState } from 'react'

export const CopyButton: React.FC<{ text: string; label: string }> = ({ text, label }) => {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className="button button--line"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setDone(true)
          setTimeout(() => setDone(false), 2500)
        } catch {
          setDone(false)
        }
      }}
    >
      <span aria-live="polite">{done ? 'Copiat' : 'Copiază'}</span>
      <span className="sr-only"> IBAN, {label}</span>
    </button>
  )
}
