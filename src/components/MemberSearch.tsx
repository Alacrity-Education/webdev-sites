'use client'
import React, { useEffect, useMemo, useState } from 'react'
import type { Organisation } from '@/types'
import { count, fold } from '@/utilities/text'

const Out: React.FC<{ href: string; label: string; name: string }> = ({ href, label, name }) => (
  <a href={href}>
    {label}
    <span aria-hidden="true" className="ext">
      {'⁠ ↗'}
    </span>
    <span className="sr"> {name} (pe alt site)</span>
  </a>
)

/** The member list, filtered by text and county. The address keeps the search, so it can be shared. */
export const MemberSearch: React.FC<{ members: Organisation[]; counties: [string, number][] }> = ({ members, counties }) => {
  const [q, setQ] = useState('')
  const [county, setCounty] = useState('')

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    setQ(p.get('q') ?? '')
    const c = p.get('judet') ?? ''
    setCounty(counties.some(([name]) => name === c) ? c : '')
  }, [counties])

  const update = (nq: string, nc: string) => {
    setQ(nq)
    setCounty(nc)
    const p = new URLSearchParams()
    if (nq.trim()) p.set('q', nq.trim())
    if (nc) p.set('judet', nc)
    window.history.replaceState(window.history.state, '', window.location.pathname + (p.size ? `?${p}` : ''))
  }

  const found = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean)
    return members.filter((m) => {
      if (county && !m.counties.includes(county)) return false
      const text = fold([m.name, m.key, m.place, m.address, ...m.counties].join(' '))
      return words.every((w) => text.includes(w))
    })
  }, [members, q, county])

  return (
    <>
      <form className="filters" onSubmit={(e) => e.preventDefault()} role="search">
        <div className="field field-wide">
          <label htmlFor="m-q">Nume sau localitate</label>
          <input id="m-q" name="q" onChange={(e) => update(e.target.value, county)} type="search" value={q} />
        </div>
        <div className="field">
          <label htmlFor="m-j">Județ</label>
          <select id="m-j" name="judet" onChange={(e) => update(q, e.target.value)} value={county}>
            <option value="">Toate județele</option>
            {[...counties]
              .sort(([a], [b]) => a.localeCompare(b, 'ro'))
              .map(([c, n]) => (
                <option key={c} value={c}>
                  {c} ({n})
                </option>
              ))}
          </select>
        </div>
        {(q || county) && (
          <button className="btn btn-line" onClick={() => update('', '')} type="button">
            Șterge filtrele
          </button>
        )}
      </form>
      <p aria-live="polite" className="result-count">
        <strong>{found.length ? count(found.length, 'organizație', 'organizații') : 'Nicio organizație găsită'}</strong>
        {!found.length && '. Încearcă alt cuvânt sau alege toate județele.'}
      </p>
      <ul className="members">
        {found.map((m) => (
          <li key={m.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" decoding="async" height={m.logo.height} loading="lazy" src={m.logo.url} width={m.logo.width} />
            <div>
              <h2>{m.name}</h2>
              <p className="place">{m.place}</p>
              <p>{m.address}</p>
              <p className="member-links">
                {m.web && <Out href={m.web} label="Site" name={m.key} />}
                {m.facebook && <Out href={m.facebook} label="Facebook" name={m.key} />}
                <Out href={m.official} label="Fișa pe fonss.ro" name={m.key} />
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="note">
        Adresele sunt cele de pe pagina oficială a membrilor, citită în decembrie 2026. Filtrul folosește județele acestor adrese; federația
        arată că membrii ei oferă servicii în 26 de județe.
      </p>
    </>
  )
}
