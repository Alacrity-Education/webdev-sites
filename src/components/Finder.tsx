'use client'
import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { PHONE } from '@content/company'
import { boarding, connections, hasStops, matchTowns, plain, routes, towns, type Place } from '@content/routes'
import { listedAt } from '@content/stations'

import { Tel } from './Bits'

function Row({ href, name, about, places }: { href: string; name: ReactNode; about: string; places: (Place & { town: string })[] }) {
  return (
    <li className="run">
      <div className="run-name">
        <a href={href}>{name}</a>
        <span>{about}</span>
        <span>Opriri: pagină nedatată, citită la 22.12.2026</span>
      </div>
      <ul className="run-places">
        {places.map((p) => (
          <li key={p.town}><b>{p.town}:</b> {p.text}{p.dated.startsWith('anunț') && <small> ({p.dated})</small>}</li>
        ))}
      </ul>
      <p className="run-time">Ora nu este publicată. <span>Sunați la <Tel n={PHONE} />.</span></p>
    </li>
  )
}

/** Search by town over all stop lists. Before anything is typed it lists the published routes. */
export function Finder({ children }: { children?: ReactNode }) {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  useEffect(() => {
    const p = new URLSearchParams(location.search)
    setFrom(p.get('de') ?? '')
    setTo(p.get('la') ?? '')
  }, [])

  const change = (de: string, la: string) => {
    setFrom(de)
    setTo(la)
    const q = new URLSearchParams()
    if (de) q.set('de', de)
    if (la) q.set('la', la)
    history.replaceState(history.state, '', q.size ? `?${q}` : location.pathname)
  }

  const start = plain(from) ? matchTowns(from) : null
  const end = plain(to) ? matchTowns(to) : null
  const all = !start && !end
  const list = useMemo(() => (all ? [] : connections(start, end)), [from, to]) // eslint-disable-line react-hooks/exhaustive-deps
  const unknown = [start && !start.length && from, end && !end.length && to].filter(Boolean) as string[]
  const shown = (typed: string, found: string[] | null) => (found?.length === 1 ? found[0]! : typed.trim())
  const heading = start && end
    ? `${shown(from, start)} – ${shown(to, end)}`
    : end ? `Trasee spre ${shown(to, end)}` : start ? `Trasee din ${shown(from, start)}` : 'Trasee'

  // Destinations that the bus stations list, although no stop list includes them.
  const listed = !list.length && [start, end]
    .flatMap((side, i) => (side?.length === 1 ? [{ town: side[0]!, other: (i ? start : end)?.[0] }] : []))
    .map(({ town, other }) => ({ town, other, at: listedAt(town).filter((s) => s !== town && (!other || other === s)) }))
    .find(({ at, town, other }) => at.length && (other || !hasStops(town)))

  return (
    <>
      <div className="wrap">
        <form
          className="search"
          role="search"
          aria-label="Caută un traseu după localitate"
          onSubmit={(e) => {
            e.preventDefault()
            ;(document.activeElement as HTMLElement | null)?.blur()
            const r = document.getElementById('rezultate')!
            r.scrollIntoView()
            r.focus({ preventScroll: true })
          }}
        >
          <label>
            <span>Din localitatea</span>
            <input list="localitati" value={from} placeholder="de ex. Horezu" onChange={(e) => change(e.target.value, to)} onFocus={(e) => e.target.select()} autoComplete="off" />
          </label>
          <button type="button" className="swap" aria-label="Schimbă plecarea cu destinația" onClick={() => change(to, from)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" /></svg>
          </button>
          <label>
            <span>Spre</span>
            <input list="localitati" value={to} placeholder="de ex. Timișoara" onChange={(e) => change(from, e.target.value)} onFocus={(e) => e.target.select()} autoComplete="off" />
          </label>
          <button type="submit" className="btn btn-go">Caută traseul</button>
          <datalist id="localitati">{towns.map((t) => <option key={t} value={t} />)}</datalist>
        </form>
      </div>

      <section className="wrap section results" id="rezultate" tabIndex={-1}>
        <h2>{heading}</h2>
        <p className="sr" role="status">
          {all ? '' : unknown.length ? 'Localitatea nu apare în listele de opriri.' : `${list.length} ${list.length === 1 ? 'traseu direct' : 'trasee directe'}.`}
        </p>
        {all ? (
          <ul className="runs">
            {routes.map((r) => (
              <Row
                key={r.slug}
                href={`/trasee/${r.slug}`}
                name={r.name}
                about={`prin ${r.via}`}
                places={[r.directions[0]!, r.directions[1]!].map((d) => ({ ...boarding(d.stops[0]!), town: d.from }))}
              />
            ))}
          </ul>
        ) : unknown.length > 0 ? (
          <p className="empty">Localitatea „{unknown.join('”, „')}” nu apare în listele publicate. Încercați alt nume sau sunați la <Tel n={PHONE} />.</p>
        ) : listed ? (
          <p className="empty">
            {listed.town} apare între destinațiile din {listed.at.join(' și ')}, dar traseul și opririle nu sunt publicate. Sunați la <Tel n={PHONE} />.
          </p>
        ) : list.length === 0 ? (
          <p className="empty">Nu este publicat niciun traseu direct între aceste localități. Pentru variante cu schimbare, sunați la <Tel n={PHONE} />.</p>
        ) : (
          <ul className="runs">
            {list.map((c) => (
              <Row
                key={c.id}
                href={`/trasee/${c.route.slug}`}
                name={<>{c.from.town} <span aria-hidden="true">→</span><span className="sr">spre</span> {c.to.town}</>}
                about={`traseul ${c.route.name}`}
                places={[{ ...boarding(c.from), town: c.from.town }]}
              />
            ))}
          </ul>
        )}
        {children}
      </section>
    </>
  )
}
