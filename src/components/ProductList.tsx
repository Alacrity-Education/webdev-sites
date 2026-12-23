'use client'

import React, { useEffect, useRef, useState } from 'react'
import { countOf, hasTemperature, type Lang, plain, T, terms } from '@/i18n'
import type { Group, Product, Row } from '@/types'
import { toggle, useOfferList } from '@/utilities/offerList'

const text = (s: string) => s.replace(/ /g, ' ')
const keyOf = (p: Product, r: Row) => text(`${r[0]}, ${p.name}, ${r[1]}`)
const slug = (s: string) => plain(s).replace(/[^a-z0-9]+/g, '-')

/** The products of a category: one line each, which opens to the description and the articles. */
export function ProductList({ groups, lang }: { groups: Group[]; lang: Lang }) {
  const t = T[lang]
  const chosen = useOfferList()
  const root = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')

  // An address such as #p790 opens that product and brings it into view.
  useEffect(() => {
    const show = () => {
      const el = /^#p\d+$/.test(location.hash) ? root.current?.querySelector<HTMLDetailsElement>(location.hash) : null
      if (!el) return
      setQuery('')
      el.open = true
      requestAnimationFrame(() => el.scrollIntoView())
    }
    show()
    addEventListener('hashchange', show)
    return () => removeEventListener('hashchange', show)
  }, [])

  const ws = terms(query)
  const fits = (p: Product) => {
    const all = plain([p.name, p.text, ...p.rows.map((r) => r[0])].join(' '))
    return ws.every((w) => all.includes(w))
  }
  const shown = groups.map((g) => ({ ...g, items: ws.length ? g.items.filter(fits) : g.items })).filter((g) => g.items.length)
  const n = shown.reduce((s, g) => s + g.items.length, 0)
  const total = groups.reduce((s, g) => s + g.items.length, 0)

  return (
    <div className="products" ref={root}>
      {total > 9 && (
        <div className="products-tools">
          <label className="filter">
            <span>{t.filter}</span>
            <input autoComplete="off" onChange={(e) => setQuery(e.target.value)} type="search" value={query} />
          </label>
          <p aria-live="polite" className="muted">
            {ws.length ? (n ? countOf(n, lang) : t.none) : ''}
          </p>
          {groups.length > 1 && !ws.length && (
            <ul className="jump">
              {groups.map((g) => (
                <li key={g.title}>
                  <a href={`#${slug(g.title!)}`}>
                    {g.title} <span>{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {shown.map((g) => (
        <section id={g.title && slug(g.title)} key={g.title ?? ''}>
          {g.title && <h2>{g.title}</h2>}
          {g.items.map((p) => (
            <details className="product" id={`p${p.id}`} key={p.id}>
              <summary>
                {g.title ? <h3>{p.name}</h3> : <h2>{p.name}</h2>}
                <span className="product-code">
                  {p.rows[0]?.[0]}
                  {p.rows.length > 1 && <span> +{p.rows.length - 1}</span>}
                </span>
                <svg aria-hidden="true" height="8" viewBox="0 0 12 8" width="12">
                  <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </summary>
              <div className="product-body">
                <div>
                  <p>{p.text}</p>
                  {!!p.specs.length && (
                    <dl className="specs">
                      {p.specs.map(([k, v], i) => (
                        <div key={i}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {hasTemperature(p) && <p className="confirm">{t.temperature}</p>}
                </div>
                <div>
                  <table className="articles">
                    <thead>
                      <tr>
                        <th scope="col">{t.table.code}</th>
                        <th scope="col">{t.table.pack}</th>
                        <th scope="col">{t.table.pieces}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.rows.map((r, i) => (
                        <tr key={i}>
                          <th scope="row">
                            <label>
                              <input checked={chosen.includes(keyOf(p, r))} onChange={() => toggle(keyOf(p, r))} type="checkbox" />
                              {r[0]}
                            </label>
                          </th>
                          <td>{r[1]}</td>
                          <td>{r[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {p.note && <p className="muted">{p.note}.</p>}
                </div>
              </div>
            </details>
          ))}
        </section>
      ))}
    </div>
  )
}
