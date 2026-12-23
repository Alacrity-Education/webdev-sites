'use client'
import Link from 'next/link'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { offers } from '@/site/strings'
import type { Deal, Listing } from '@/types'
import { type Filters, fits, NO_FILTERS, number, readFilters, roomChoices, writeFilters, zonesOf } from './filters'
import { OfferCard } from './OfferCard'
import { useSaved } from './saved'

const STEP = 24
const SORTS = { crescator: 'Preț crescător', descrescator: 'Preț descrescător', suprafata: 'Suprafață mare întâi' }

/** One list of offers with its filters. The filters live in the address, so a search can be sent on. */
export const ListingsView: React.FC<{ all: Listing[]; deal?: Deal; kind: string }> = ({ all, deal, kind }) => {
  const [f, setF] = useState<Filters>(NO_FILTERS)
  const [sort, setSort] = useState<keyof typeof SORTS>('crescator')
  const [shown, setShown] = useState(STEP)
  const list = useRef<HTMLUListElement>(null)
  const saved = useSaved().length

  useEffect(() => {
    const read = () => {
      const next = readFilters(window.location.search)
      // A zone or room count that this list does not offer would hide everything with no visible reason.
      if (!all.some((o) => o.z === next.zona)) next.zona = ''
      if (!roomChoices(kind)?.some(([v]) => v === next.camere)) next.camere = ''
      setF(next)
    }
    read()
    window.addEventListener('popstate', read)
    return () => window.removeEventListener('popstate', read)
  }, [all, kind])
  const change = (next: Filters) => {
    setF(next)
    setShown(STEP)
    window.history.replaceState(window.history.state, '', window.location.pathname + writeFilters(next))
  }
  const set = (key: keyof Filters) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => change({ ...f, [key]: e.target.value })

  const zones = useMemo(() => zonesOf(all), [all])
  const rooms = roomChoices(kind)
  const found = useMemo(() => {
    const price = (o: Listing) => (deal === 'i' ? o.r : deal === 'v' ? o.s : (o.s ?? (o.r && o.r * 200)))
    const by = { crescator: (o: Listing) => price(o) ?? Infinity, descrescator: (o: Listing) => -(price(o) ?? 0), suprafata: (o: Listing) => -(o.m ?? 0) }[sort]
    return all.filter((o) => fits(o, f, deal)).sort((a, b) => by(a) - by(b) || 0)
  }, [all, f, sort, deal])
  const active = Object.values(f).some(Boolean)

  return (
    <>
      {all.length > STEP && (
        <form className="filters" onSubmit={(e) => e.preventDefault()}>
          <label>
            Zona
            <select onChange={set('zona')} value={zones.some(([z]) => z === f.zona) ? f.zona : ''}>
              <option value="">Toate zonele</option>
              {zones.map(([z, n]) => (
                <option key={z} value={z}>
                  {z} ({n})
                </option>
              ))}
            </select>
          </label>
          {rooms && (
            <label>
              Camere
              <select onChange={set('camere')} value={f.camere}>
                <option value="">Oricâte</option>
                {rooms.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            {deal === 'i' ? 'Chirie maximă, €' : 'Preț maxim, €'}
            <input autoComplete="off" inputMode="numeric" onChange={set('pret')} placeholder={deal === 'i' ? '1.500' : '150.000'} value={f.pret} />
          </label>
          <label>
            Suprafață minimă, m²
            <input autoComplete="off" inputMode="numeric" onChange={set('mp')} placeholder="50" value={f.mp} />
          </label>
          <label>
            Ordine
            <select onChange={(e) => setSort(e.target.value as keyof typeof SORTS)} value={sort}>
              {Object.entries(SORTS).map(([k, l]) => (
                <option key={k} value={k}>
                  {l}
                </option>
              ))}
            </select>
          </label>
        </form>
      )}
      <div className="found">
        <p aria-live="polite">
          <strong>{found.length ? offers(found.length) : 'Nicio ofertă'}</strong>
          {active && ` din ${all.length}`}
          {f.pret && number(f.pret) > 0 && ', fără cele cu preț la cerere'}
        </p>
        {active && (
          <button className="plain" onClick={() => change(NO_FILTERS)} type="button">
            Șterge filtrele
          </button>
        )}
        <Link href="/oferte-salvate">Oferte salvate{saved > 0 && ` (${saved})`}</Link>
      </div>
      {found.length ? (
        <ul className="cards" ref={list}>
          {found.slice(0, shown).map((o) => (
            <OfferCard deal={deal} key={o.id} offer={o} />
          ))}
        </ul>
      ) : (
        <p>Nicio ofertă nu se potrivește. Lărgiți căutarea sau sunați la agenție.</p>
      )}
      {found.length > shown && (
        <p className="more">
          <button
            className="btn"
            onClick={() => {
              const at = shown
              setShown(shown + STEP)
              requestAnimationFrame(() => list.current?.children[at]?.querySelector('a')?.focus({ preventScroll: true }))
            }}
            type="button"
          >
            Arată încă {Math.min(STEP, found.length - shown)}
          </button>
          <span>
            {shown} din {found.length}
          </span>
        </p>
      )}
    </>
  )
}

export const SavedView = () => {
  const saved = useSaved()
  return saved.length ? (
    <ul className="cards">
      {saved.map((o) => (
        <OfferCard key={o.id} offer={o} />
      ))}
    </ul>
  ) : (
    <div className="stack">
      <p>Nu sunt oferte salvate.</p>
      <p className="actions">
        <Link className="btn" href="/vanzari">
          Vânzări
        </Link>
        <Link className="btn btn-line" href="/inchirieri">
          Închirieri
        </Link>
      </p>
    </div>
  )
}
