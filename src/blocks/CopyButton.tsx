'use client'
import React, { useState } from 'react'

/** Copies the account without spaces. Says so on the button and to screen readers. */
export const CopyButton: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  return (
    <button
      aria-label={`Copiază ${label}`}
      className="btn btn-line copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setState('done')
        } catch {
          setState('failed')
        }
        setTimeout(() => setState('idle'), 3000)
      }}
      type="button"
    >
      <span aria-live="polite">{{ idle: 'Copiază', done: 'Copiat', failed: 'Selectați textul' }[state]}</span>
    </button>
  )
}
