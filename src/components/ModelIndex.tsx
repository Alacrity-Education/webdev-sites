'use client'
import React, { useState } from 'react'

export type IndexRow = { name: string; what: string; href: string; group: string; keys: { code: string; href: string }[] }

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]/g, '')

/** All models in one list, filtered while typing. Codes from the tables (DCM16) link to their own row. */
export function ModelIndex({ rows }: { rows: IndexRow[] }) {
  const [query, setQuery] = useState('')
  const words = query.trim().split(/\s+/).map(plain).filter(Boolean)
  const codes = (r: IndexRow) => (words.length === 1 && words[0]!.length > 2 ? r.keys.filter((k) => plain(k.code).startsWith(words[0]!)) : [])
  const hit = (r: IndexRow) => codes(r).length > 0 || words.every((w) => plain(`${r.name}${r.what}${r.group}`).includes(w))
  const shown = rows.filter(hit)
  return (
    <div className="index">
      <label htmlFor="cauta">Căutați un model</label>
      <input autoComplete="off" id="cauta" onChange={(e) => setQuery(e.target.value)} placeholder="de exemplu UDC2500 sau DCM16" type="search" value={query} />
      <p aria-live="polite" className="note">
        {!words.length ? `${rows.length} de modele și familii` : shown.length === 1 ? 'Un rezultat' : shown.length ? `${shown.length} rezultate` : ''}
      </p>
      {shown.length ? (
        <ul>
          {shown.map((r) => (
            <li key={r.name}>
              <a href={r.href}>{r.name}</a>
              <span>{r.what}</span>
              <span className="note">{r.group}</span>
              {codes(r).length > 0 && (
                <span className="codes">
                  {codes(r)
                    .slice(0, 8)
                    .map((k) => (
                      <a href={k.href} key={k.code}>
                        {k.code}
                      </a>
                    ))}
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Niciun model găsit. Pentru coduri de senzori deschideți <a href="/senzori-honeywell">lista Honeywell</a> sau <a href="/contact">cereți o ofertă</a>.
        </p>
      )}
    </div>
  )
}
