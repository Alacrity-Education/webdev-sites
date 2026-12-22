'use client'
import React, { useEffect, useMemo, useState } from 'react'
import { count, fold, formatDate } from './text'
import type { County, Person } from './types'

const tel = (n: string) => `tel:+4${n.replace(/\D/g, '')}`

const Entry: React.FC<{ p: Person }> = ({ p }) => (
  <li>
    <h3>{p.name}</h3>
    <p>{p.address ?? 'Tabloul nu dă o adresă pentru această înscriere.'}</p>
    {p.phones && (
      <p className="phones">
        {p.phones.map((t) => (
          <span key={t.n}>
            <a href={tel(t.n)}>{t.n.replace(/ /g, '\u00a0')}</a>
            {t.kind && ` (${t.kind})`}
          </span>
        ))}
      </p>
    )}
    {p.email?.map((m) => (
      <p key={m}>
        <a href={`mailto:${m}`}>{m}</a>
      </p>
    ))}
    {p.web?.map((w) => (
      <p key={w}>
        <a href={`https://${w}`}>
          {w}
          <span aria-hidden="true">{'\u00a0'}↗</span>
          <span className="sr-only"> (pe alt site)</span>
        </a>
      </p>
    ))}
    {p.note && <p className="note">{p.note}</p>}
  </li>
)

/**
 * The register, filtered by name or address, county and court. The address bar keeps the
 * search, so a result can be shared. Without JavaScript the whole list is shown.
 */
export const RegisterList: React.FC<{ people: Person[]; counties: County[]; county?: string; phone: string; phoneHref: string }> = ({
  people,
  counties,
  county: fixed,
  phone,
  phoneHref,
}) => {
  const [q, setQ] = useState('')
  const [county, setCounty] = useState(fixed ?? '')
  const [court, setCourt] = useState('')
  const shown = counties.filter((c) => !county || c.name === county)

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const known = counties.filter((c) => !fixed || c.name === fixed)
    const i = known.find((c) => c.courts.includes(p.get('instanta') ?? ''))
    setQ(p.get('q') ?? '')
    setCourt(i ? p.get('instanta')! : '')
    setCounty(fixed ?? i?.name ?? known.find((c) => c.name === p.get('judet'))?.name ?? '')
  }, [counties, fixed])

  const update = (nq: string, nj: string, ni: string) => {
    const keep = !nj || counties.find((c) => c.name === nj)?.courts.includes(ni) ? ni : ''
    setQ(nq)
    setCounty(nj)
    setCourt(keep)
    const p = new URLSearchParams()
    if (nq.trim()) p.set('q', nq.trim())
    if (nj && !fixed) p.set('judet', nj)
    if (keep) p.set('instanta', keep)
    window.history.replaceState(window.history.state, '', window.location.pathname + (p.size ? `?${p}` : ''))
  }

  const found = useMemo(() => {
    const words = fold(q).split(/[\s,-]+/).filter(Boolean)
    return people.filter((p) => {
      if ((county && p.county !== county) || (court && p.court !== court)) return false
      const text = fold([p.name, p.court, p.address ?? '', p.note ?? ''].join(' '))
      return words.every((w) => text.includes(w))
    })
  }, [people, q, county, court])

  const active = found.filter((p) => !p.mention)
  const mentions = found.filter((p) => p.mention)
  const groups = shown.flatMap((c) => c.courts.filter((t) => !court || t === court).map((t) => ({ county: c.name, court: t, list: active.filter((p) => p.court === t) })))
  const visible = q.trim() ? groups.filter((g) => g.list.length) : groups
  const filtered = !!q || !!court || (!fixed && !!county)

  return (
    <>
      <form className="filters" onSubmit={(e) => e.preventDefault()} role="search">
        <div className="field field-wide">
          <label htmlFor="r-q">Nume sau adresă</label>
          <input id="r-q" type="search" autoComplete="off" value={q} onChange={(e) => update(e.target.value, county, court)} />
        </div>
        {!fixed && (
          <div className="field">
            <label htmlFor="r-j">Județul</label>
            <select id="r-j" value={county} onChange={(e) => update(q, e.target.value, court)}>
              <option value="">Toate județele</option>
              {counties.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        )}
        <div className="field">
          <label htmlFor="r-i">Judecătoria</label>
          <select id="r-i" value={court} onChange={(e) => update(q, county, e.target.value)}>
            <option value="">Toate judecătoriile</option>
            {shown.map((c) => (
              <optgroup key={c.name} label={`Județul ${c.name}`}>
                {c.courts.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        {filtered && (
          <button className="button" type="button" onClick={() => update('', fixed ?? '', '')}>
            Șterge filtrele
          </button>
        )}
      </form>
      <p aria-live="polite" className="result-count">
        <strong>{count(active.length, 'înscriere', 'înscrieri')}</strong> fără mențiuni
        {mentions.length > 0 && (
          <>
            {' și '}
            <a href="#mentiuni">{mentions.length} cu {mentions.length === 1 ? 'mențiune' : 'mențiuni'}</a>
          </>
        )}
        {!found.length && !!q.trim() && '. Încercați alt cuvânt sau ștergeți filtrele.'}
      </p>

      {visible.map((g) => {
        const also = g.list.length ? [] : people.filter((p) => !p.mention && p.court !== g.court && p.address?.includes(`; ${g.court},`))
        return (
          <section className="court" key={g.court}>
            <h2>
              Judecătoria {g.court}
              {!fixed && g.court !== g.county && <span> județul {g.county}</span>}
            </h2>
            {g.list.length ? (
              <ul className="members">
                {g.list.map((p) => (
                  <Entry key={p.name} p={p} />
                ))}
              </ul>
            ) : (
              <p className="none">
                Tabloul nu arată aici niciun executor fără mențiuni.
                {also.map((p) => ` ${p.name} (Judecătoria ${p.court}) are și o adresă în ${g.court}.`)} Întrebați Camera: <a href={phoneHref}>{phone}</a>.
              </p>
            )}
          </section>
        )
      })}

      {mentions.length > 0 && (
        <section className="court" id="mentiuni">
          <h2>Înscrieri cu mențiuni</h2>
          <p className="intro">
            Aceste persoane apar în tabloul publicat cu o mențiune: suspendare, încetarea calității, deces sau asociere la altă Cameră. Datele lor de contact
            nu sunt preluate aici.
          </p>
          <ul className="mentions">
            {mentions.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>Judecătoria {p.court}</p>
                <p>
                  {p.mention}
                  {p.note && `. ${p.note}`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="court" id="sursa">
        <h2>De când este tabloul</h2>
        <p className="intro">Camera nu tipărește o dată pe tablou. Datele de mai jos arată când a fost modificată ultima oară fiecare pagină oficială.</p>
        <ul className="plain-list">
          {counties
            .filter((c) => !fixed || c.name === fixed)
            .map((c) => (
              <li key={c.name}>
                <a href={c.source}>
                  Tabloul oficial, județul {c.name}
                  <span aria-hidden="true">{'\u00a0'}↗</span>
                  <span className="sr-only"> (pe alt site)</span>
                </a>
                : {formatDate(c.updated)}
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}
