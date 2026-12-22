'use client'
import React, { useState } from 'react'

/** The account number in groups of four, and a button that copies it without spaces. */
export const CopyIban: React.FC<{ iban: string; label: string }> = ({ iban, label }) => {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(iban)
      setState('done')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('idle'), 3000)
  }
  return (
    <span className="iban">
      <span className="iban__number">{iban.replace(/(.{4})(?=.)/g, '$1 ')}</span>
      <button type="button" className="button button--line" onClick={copy}>
        Copiază<span className="sr-only"> IBAN-ul pentru {label}</span>
      </button>
      <span role="status" className="iban__status">
        {state === 'done' && 'IBAN copiat.'}
        {state === 'failed' && 'Nu s-a putut copia. Selectează numărul.'}
      </span>
    </span>
  )
}
