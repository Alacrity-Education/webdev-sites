'use client'
import React, { useState } from 'react'

type Code = { code: string; label: string }
export type Category = { nr: number; title: string; codes: Code[] }

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** The REL codes by category. Typing filters them by code or word; without a filter the categories are folded. */
export const RelList: React.FC<{ categories: Category[] }> = ({ categories }) => {
  const [text, setText] = useState('')
  // Without the ending, "inflație" also finds "Inflația".
  const typed = plain(text.trim())
  const q = typed.length > 4 ? typed.replace(/(?:ul|[aeiu])$/, '') : typed
  const shown = q
    ? categories
        .map((c) =>
          plain(c.title).includes(q)
            ? c
            : { ...c, codes: c.codes.filter((k) => plain(k.label).includes(q) || plain(k.code).startsWith(q)) },
        )
        .filter((c) => c.codes.length)
    : categories
  const count = shown.reduce((n, c) => n + c.codes.length, 0)
  return (
    <div className="rel">
      <label className="rel__search">
        <span>Caută un cod sau un domeniu</span>
        <input type="search" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" />
      </label>
      <p className="small" role="status">
        {q ? (count ? `Coduri găsite: ${count}` : 'Niciun cod găsit.') : 'De exemplu: 8J, inflație, turism.'}
      </p>
      <div className="docs">
        {shown.map((c) => (
          <details key={`${c.nr}${q ? 'f' : ''}`} open={q ? true : undefined}>
            <summary>
              <h3>
                {c.nr}. {c.title}
              </h3>
            </summary>
            <ul className="rel__codes">
              {c.codes.map((k) => (
                <li key={k.code + k.label}>
                  <strong>{k.code}</strong> <span>{k.label}</span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  )
}
