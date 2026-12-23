'use client'
import React, { useState } from 'react'
import { add } from './request'

/** A product the visitor writes in, for what the lists do not name. */
export const AddOwn: React.FC<{ label: string; prefix?: string }> = ({ label, prefix }) => {
  const [text, setText] = useState('')
  const [done, setDone] = useState('')
  return (
    <form
      className="field"
      onSubmit={(e) => {
        e.preventDefault()
        const t = text.trim()
        if (!t) return
        add(prefix ? `${prefix}: ${t}` : t)
        setDone(t)
        setText('')
      }}
    >
      <label htmlFor="alt-produs">{label}</label>
      <div>
        <input autoComplete="off" id="alt-produs" maxLength={120} onChange={(e) => setText(e.target.value)} type="text" value={text} />
        <button className="btn" type="submit">
          Adăugați
        </button>
      </div>
      <p aria-live="polite" className="status">
        {done && `Adăugat în cerere: ${done}`}
      </p>
    </form>
  )
}
