'use client'

import React, { useState } from 'react'

/** Copies a text, for visitors whose browser has no e-mail program set up. */
export function CopyText({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState<'yes' | 'no' | null>(null)
  return (
    <>
      <button
        className="btn btn-line"
        onClick={() =>
          navigator.clipboard.writeText(text).then(
            () => setDone('yes'),
            () => setDone('no'),
          )
        }
        type="button"
      >
        {label}
      </button>
      <span className="copied" role="status">
        {done === 'yes' && 'Copiat.'}
        {done === 'no' && 'Browserul nu a permis copierea. Selectați textul și copiați-l.'}
      </span>
    </>
  )
}
