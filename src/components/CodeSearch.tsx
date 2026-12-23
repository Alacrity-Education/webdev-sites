'use client'

import React, { useState } from 'react'
import { articles } from '@/utilities/count'
import { lei } from './Items'

/** code, address, category, section, size, price */
export type Row = [string, string, string, string, string, number]
const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const MAX = 20

/** Finds an article of the catalogue by its code. */
export function CodeSearch({ rows, example }: { rows: Row[]; example: string }) {
  const [text, setText] = useState('')
  const q = key(text)
  const found = q.length < 2 ? [] : rows.filter((r) => key(r[0]).includes(q)).sort((a, b) => +key(b[0]).startsWith(q) - +key(a[0]).startsWith(q))
  return (
    <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
      <label htmlFor="cod">Căutați după cod</label>
      <input autoComplete="off" id="cod" onChange={(e) => setText(e.target.value)} placeholder={`de exemplu ${example}`} type="search" value={text} />
      <p aria-live="polite">
        {q.length < 2
          ? 'Scrieți cel puțin două semne din cod.'
          : found.length === 0
            ? 'Niciun articol cu acest cod. Verificați codul sau sunați-ne.'
            : found.length > MAX
              ? `${articles(found.length)}. Se văd primele ${MAX}; scrieți mai mult din cod.`
              : `${articles(found.length)}.`}
        {found.some((r) => r[5]) && ' Prețurile se confirmă la telefon.'}
      </p>
      {found.length > 0 && (
        <ul>
          {found.slice(0, MAX).map(([code, href, category, section, size, price]) => (
            <li key={href}>
              <a href={href}>
                <strong>{code}</strong>
                <span>{[category, section, size].filter(Boolean).join(', ')}</span>
                <span className="price">{price ? lei(price) : 'Preț la cerere'}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}
