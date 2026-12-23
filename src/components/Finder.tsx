'use client'
import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { connections, matchTowns, plain, stopKey, towns, type Connection } from '@content/routes'
import { PhoneFirst } from './Bits'
import { Combobox } from './Combobox'

const HOME = 'Bârlad'
/** Two villages have the same name: "Popeni (între Zorleni și Bursuci)". */
const name = (key: string) => key.replace(/ \(.*/, '')
const detail = (key: string, place: string) => place || /\((.*)\)/.exec(key)?.[1] || ''
/** The name of the town that was typed, or nothing while the text still fits several names. */
const same = (found: string[] | null) => (new Set(found?.map(name)).size === 1 ? name(found![0]!) : '')

function Row({ c, pair }: { c: Connection; pair: boolean }) {
  const leave = detail(stopKey(c.from), c.from.place)
  const arrive = detail(c.to, c.toPlace)
  const arrivals = pair && c.trips.some((t) => t.arr)
  return (
    <li className="run">
      <div className="run-name">
        <a href={`/curse/${c.route.slug}`}>{name(stopKey(c.from))} <span aria-hidden="true">→</span><span className="sr">spre</span> {name(c.to)}</a>
        {leave && <span>plecare: {leave}</span>}
        {pair && arrive && <span>sosire: {arrive}</span>}
      </div>
      <ul className={arrivals ? 'times times-pair' : 'times'}>
        {c.trips.map((t, i) => (
          <li key={i}>
            <strong>{t.dep}</strong>
            {arrivals && <span> – {t.arr}</span>}
          </li>
        ))}
      </ul>
    </li>
  )
}

/** Search by town over all timetables. Before anything is typed it lists every service, departures from Bârlad first. */
export function Finder({ title, intro, photo, note }: { title: string; intro?: ReactNode; photo?: ReactNode; note: ReactNode }) {
  const [from, setFrom] = useState(HOME)
  const [to, setTo] = useState('')

  useEffect(() => {
    const p = new URLSearchParams(location.search)
    if (p.has('de')) setFrom(p.get('de')!)
    if (p.has('la')) setTo(p.get('la')!)
  }, [])

  const change = (de: string, la: string) => {
    setFrom(de)
    setTo(la)
    const q = new URLSearchParams()
    if (de !== HOME || la) q.set('de', de)
    if (la) q.set('la', la)
    history.replaceState(history.state, '', q.size ? `?${q}` : location.pathname)
  }

  const start = plain(from) ? matchTowns(from) : null
  const end = plain(to) ? matchTowns(to) : null
  const list = useMemo(() => connections(start, end), [from, to]) // eslint-disable-line react-hooks/exhaustive-deps
  // Towns with a direct service to or from the one in the other field, offered first in its list.
  const direct = useMemo(() => ({
    from: same(end) ? towns.filter((t) => connections([t], end).length) : [],
    to: same(start) ? towns.filter((t) => connections(start, [t]).length) : [],
  }), [from, to]) // eslint-disable-line react-hooks/exhaustive-deps
  const fromHome = start?.length === 1 && start[0] === HOME && !end
  const elsewhere = fromHome ? connections(['Tulcea'], null) : []
  const pair = !!end
  const unknown = [start && !start.length && from, end && !end.length && to].filter(Boolean) as string[]
  const shown = (typed: string, found: string[] | null) => (found?.length === 1 ? name(found[0]!) : typed.trim())
  const heading = end
    ? start ? `${shown(from, start)} – ${shown(to, end)}` : `Curse spre ${shown(to, end)}`
    : start ? `Plecări din ${shown(from, start)}` : 'Toate cursele'
  // Some timetables print only one direction.
  const back = list.length === 0 && start?.length ? connections(end, start) : []

  return (
    <>
      <section className={photo ? 'hero' : 'hero hero-plain'}>
        <div className="hero-panel">
          <h1>{title}</h1>
          {intro && <div className="hero-intro">{intro}</div>}
          <form
            role="search"
            aria-label="Caută o cursă după localitate"
            onSubmit={(e) => {
              e.preventDefault()
              ;(document.activeElement as HTMLElement | null)?.blur()
              const r = document.getElementById('rezultate')!
              r.scrollIntoView()
              r.focus({ preventScroll: true })
            }}
          >
            <Combobox
              label="Din localitatea"
              value={from}
              onChange={(de) => change(de, to)}
              options={towns}
              first={direct.from}
              firstLabel={`Direct spre ${same(end)}`}
              restLabel="Alte localități"
              match={matchTowns}
              none="Localitatea nu apare în orare."
            />
            <button type="button" className="swap" aria-label="Schimbă plecarea cu destinația" onClick={() => change(to, from)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4" /></svg>
            </button>
            <Combobox
              label="Spre"
              value={to}
              onChange={(la) => change(from, la)}
              options={towns}
              first={direct.to}
              firstLabel={`Direct din ${same(start)}`}
              restLabel="Alte localități"
              match={matchTowns}
              placeholder="de ex. Brașov"
              none="Localitatea nu apare în orare."
            />
            <button type="submit" className="btn btn-go">Vezi orele</button>
          </form>
        </div>
        {photo && <div className="hero-photo">{photo}</div>}
      </section>

      <section className="wrap section results" id="rezultate" tabIndex={-1}>
        <h2>{heading}</h2>
        <PhoneFirst />
        <p className="sr" role="status">
          {unknown.length ? 'Localitatea nu apare în orare.' : `${list.length} ${list.length === 1 ? 'traseu direct' : 'trasee directe'}.`}
        </p>
        {pair && list.some((c) => c.trips[0]?.arr) && (
          <p className="small">Prima oră este plecarea, a doua este ora din orar la destinație.</p>
        )}
        {unknown.length > 0 ? (
          <p className="empty">Localitatea „{unknown.join('”, „')}” nu apare în orare. Încercați alt nume sau sunați la autogară.</p>
        ) : back.length > 0 ? (
          <p className="empty">
            Pentru {name(back[0]!.from.town)} – {name(back[0]!.to)} avem doar{' '}
            <a href={`/curse/${back[0]!.route.slug}`}>orarul într-un sens</a>. Pentru întoarcere, sunați la autogară.
          </p>
        ) : list.length === 0 ? (
          <p className="empty">Nu avem în orar nicio cursă directă între aceste localități. Pentru variante cu schimbare, sunați la autogară.</p>
        ) : (
          <ul className="runs">{list.map((c) => <Row key={c.id} c={c} pair={pair} />)}</ul>
        )}
        {elsewhere.length > 0 && (
          <>
            <h3>Fără oprire în Bârlad</h3>
            <ul className="runs">{elsewhere.map((c) => <Row key={c.id} c={c} pair={false} />)}</ul>
          </>
        )}
        {note}
      </section>
    </>
  )
}
