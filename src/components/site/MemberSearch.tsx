'use client'
import React, { useEffect, useMemo, useState } from 'react'

import type { Member } from './content'
import { fold } from './fold'
import { nb } from './ui'

const KINDS = { uniune: 'Uniuni și asociații', cooperativa: 'Cooperative' } as const

/** Direct members filtered by text, county and kind. The address keeps the search, so it can be shared. */
export const MemberSearch: React.FC<{ members: Member[] }> = ({ members }) => {
  const [q, setQ] = useState('')
  const [county, setCounty] = useState('')
  const [kind, setKind] = useState('')
  const counties = useMemo(
    () => [...new Set(members.map((m) => m.county))].sort((a, b) => a.localeCompare(b, 'ro')),
    [members],
  )

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    setQ(p.get('q') ?? '')
    const c = p.get('judet') ?? ''
    setCounty(counties.includes(c) ? c : '')
    const k = p.get('tip') ?? ''
    setKind(k in KINDS ? k : '')
  }, [counties])

  const update = (nq: string, nc: string, nk: string) => {
    setQ(nq)
    setCounty(nc)
    setKind(nk)
    const p = new URLSearchParams()
    if (nq.trim()) p.set('q', nq.trim())
    if (nc) p.set('judet', nc)
    if (nk) p.set('tip', nk)
    window.history.replaceState(window.history.state, '', window.location.pathname + (p.size ? `?${p}` : ''))
  }

  const found = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean)
    return members.filter((m) => {
      if ((county && m.county !== county) || (kind && m.kind !== kind)) return false
      const text = fold([m.name, m.fullName, m.place, m.county, m.address, m.representative].join(' '))
      return words.every((w) => text.includes(w))
    })
  }, [members, q, county, kind])

  return (
    <>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Nume sau localitate
          <input type="search" value={q} onChange={(e) => update(e.target.value, county, kind)} />
        </label>
        <label>
          Județ
          <select value={county} onChange={(e) => update(q, e.target.value, kind)}>
            <option value="">Toate județele</option>
            {counties.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Tip
          <select value={kind} onChange={(e) => update(q, county, e.target.value)}>
            <option value="">Toți membrii</option>
            {Object.entries(KINDS).map(([k, l]) => (
              <option key={k} value={k}>
                {l}
              </option>
            ))}
          </select>
        </label>
        {(q || county || kind) && (
          <button type="button" className="button button--line" onClick={() => update('', '', '')}>
            Șterge filtrele
          </button>
        )}
      </form>
      <p className="count" aria-live="polite">
        {found.length === 0
          ? 'Niciun membru găsit. Încearcă alt cuvânt sau alege toate județele.'
          : found.length === 1
            ? '1 membru asociat'
            : `${found.length}${found.length > 19 ? ' de' : ''} membri asociați`}
      </p>
      <ul className="cards members">
        {found.map((m) => (
          <li key={m.id} className="card">
            <p className="card__meta">{m.county === 'București' ? 'București' : `Județul ${m.county}`}</p>
            <h2>{nb(m.name)}</h2>
            {m.fullName && <p className="small">{nb(m.fullName)}</p>}
            <p>
              {m.county !== 'București' && `${m.place}, `}
              {nb(m.address)}
            </p>
            <p>
              {m.phone ? (
                <>
                  Telefon: <a href={`tel:+4${m.phone.replace(/ /g, '')}`}>{nb(m.phone)}</a>
                </>
              ) : (
                'Telefon: nu apare în lista oficială'
              )}
              <br />
              Reprezentant: {m.representative}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}
