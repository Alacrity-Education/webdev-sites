'use client'
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { County, Rep, Shape } from '@/types'
import { tel } from '@/utilities/phone'
import { CountyMap } from './CountyMap'

const count = (n: number) => (n === 0 ? 'niciun partener' : n === 1 ? '1 partener' : `${n}${n >= 20 ? ' de' : ''} parteneri`)
const Phones: React.FC<{ list: string[] }> = ({ list }) => (
  <>
    {list.map((p, i) => (
      <React.Fragment key={p}>
        {i > 0 && ', '}
        <a href={tel(p)}>{p}</a>
      </React.Fragment>
    ))}
  </>
)

/** Chooses a county by map, list or address (#cluj) and shows its representative and its partners.
 *  Without JavaScript every county stays in the list and opens on its own. */
export function Finder({ counties, reps, shapes }: { counties: County[]; reps: Rep[]; shapes: Shape[] }) {
  const id = useId()
  const [slug, setSlug] = useState<string | null>(null)
  const results = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1))
      if (!counties.some((c) => c.slug === h)) return
      setSlug(h)
      requestAnimationFrame(() => results.current?.scrollIntoView({ block: 'start' }))
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [counties])

  const pick = useCallback((s: string | null, scroll?: boolean) => {
    setSlug(s)
    history.replaceState(null, '', s ? `#${s}` : location.pathname)
    // On phones the results are under the map.
    if (s && scroll && matchMedia('(max-width: 63.99rem)').matches) requestAnimationFrame(() => results.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
  }, [])

  return (
    <div className="finder">
      <div className="finder-choose">
        <p className="field">
          <label htmlFor={id}>Județul lucrării</label>
          <select id={id} onChange={(e) => pick(e.target.value || null)} value={slug ?? ''}>
            <option value="">Toate județele</option>
            {counties.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} ({c.dealers.length})
              </option>
            ))}
          </select>
        </p>
        <CountyMap current={slug} onPick={(s) => pick(s, true)} shapes={shapes} withDealers={counties.filter((c) => c.dealers.length).map((c) => c.slug)} />
        <p className="map-note">Roșu deschis: județe cu parteneri. Limitele județelor: geoBoundaries.</p>
      </div>
      <div aria-live="polite" className="finder-results" ref={results}>
        {counties.map((c) => {
          const rep = c.rep === null ? null : reps[c.rep]!
          return (
            <details id={c.slug} hidden={slug !== null && slug !== c.slug} key={c.slug} open={slug === c.slug || undefined}>
              <summary>
                <h2>{c.name}</h2>
                <span>{count(c.dealers.length)}</span>
              </summary>
              <p className="rep">
                {rep ? (
                  <>
                    <span>Reprezentant zonal</span>
                    <strong>{rep.name}</strong>
                    <a href={tel(rep.phone)}>{rep.phone}</a>
                    <a href={`mailto:${rep.email}`}>{rep.email}</a>
                  </>
                ) : (
                  <span className="none">
                    Județul nu are un reprezentant zonal. Sunați la sediul din Cluj-Napoca: <a href={tel('0264 414 041')}>0264 414 041</a>.
                  </span>
                )}
              </p>
              {c.dealers.length > 0 && (
                <ul className="dealers">
                  {c.dealers.map((d, i) => (
                    <li key={d.name + i}>
                      <h3>{d.name}</h3>
                      <p>
                        <strong>{d.town}</strong>
                        {d.address.map((a) => (
                          <React.Fragment key={a}>
                            <br />
                            {a}
                          </React.Fragment>
                        ))}
                      </p>
                      <p>{d.phones.length ? <Phones list={d.phones} /> : <span className="muted">Telefon: întrebați la IMCOP</span>}</p>
                      {d.web && <p className="muted">{d.web}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </details>
          )
        })}
        {slug && (
          <p>
            <button className="btn btn-line" onClick={() => pick(null)} type="button">
              Arată toate județele
            </button>
          </p>
        )}
      </div>
    </div>
  )
}

/** The short form on the home page: it leads to the county on the partners page. */
export function FinderShort({ counties, shapes }: { counties: { slug: string; name: string; dealers: number }[]; shapes: Shape[] }) {
  const id = useId()
  return (
    <div className="finder-short">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const s = new FormData(e.currentTarget).get('judet')
          location.href = `/parteneri${s ? `#${s}` : ''}`
        }}
      >
        <p className="field">
          <label htmlFor={id}>Județul lucrării</label>
          <select defaultValue="" id={id} name="judet">
            <option value="">Toate județele</option>
            {counties.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} ({c.dealers})
              </option>
            ))}
          </select>
        </p>
        <button className="btn" type="submit">
          Arată partenerii
        </button>
        <p className="map-note">Roșu deschis pe hartă: județe cu parteneri. Limitele județelor: geoBoundaries.</p>
      </form>
      <CountyMap shapes={shapes} withDealers={counties.filter((c) => c.dealers).map((c) => c.slug)} />
    </div>
  )
}
