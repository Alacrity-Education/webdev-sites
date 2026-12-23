'use client'

import { useId, useMemo, useRef, useState } from 'react'

/** [name, place in the catalogue, page, data sheet or ''] from /catalog.json. */
type Row = [string, string, string, string]
const MAX = 24

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
/** "gfc10/21", "GFC 10-21" and "gfc 1021" find the same product. */
const tight = (s: string) => plain(s).replace(/[^a-z0-9]/g, '')

/** Finds a product by its model name or by the group it belongs to. The list loads at the first use. */
export const ModelSearch: React.FC<{ hint: string }> = ({ hint }) => {
  const id = useId()
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState<Row[] | null>(null)
  const [failed, setFailed] = useState(false)
  const asked = useRef(false)
  const load = () => {
    if (asked.current) return
    asked.current = true
    setFailed(false)
    fetch('/catalog.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setRows)
      .catch(() => {
        asked.current = false
        setFailed(true)
      })
  }
  const index = useMemo(() => rows?.map((r) => ({ r, name: tight(r[0]), all: plain(`${r[0]} ${r[1]}`) })), [rows])
  const q = tight(query)
  const found = useMemo(() => {
    if (!index || q.length < 2) return null
    const words = plain(query).split(/\s+/).filter(Boolean)
    const starts = index.filter((e) => e.name.startsWith(q))
    const has = index.filter((e) => !e.name.startsWith(q) && e.name.includes(q))
    const rest = index.filter((e) => !e.name.includes(q) && words.every((w) => e.all.includes(w)))
    return [...starts, ...has, ...rest].map((e) => e.r)
  }, [index, q, query])

  return (
    <div className="search">
      <form onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor={id}>{hint}</label>
        <input
          autoComplete="off"
          id={id}
          onChange={(e) => {
            load()
            setQuery(e.target.value)
          }}
          onFocus={load}
          spellCheck={false}
          type="search"
          value={query}
        />
      </form>
      <p className="found" role="status">
        {failed
          ? 'Lista de produse nu s-a încărcat. Alegeți produsul din listele de mai jos.'
          : found &&
            (found.length === 0
              ? 'Niciun model cu acest nume. Încercați o parte din nume sau sunați-ne.'
              : `${found.length === 1 ? 'Un rezultat' : `${found.length}${found.length % 100 > 19 || found.length % 100 === 0 ? ' de' : ''} rezultate`}${found.length > MAX ? `, primele ${MAX} mai jos` : ''}`)}
      </p>
      {!!found?.length && (
        <ul className="results">
          {found.slice(0, MAX).map(([name, where, page, pdf], i) => (
            <li key={i}>
              <strong>{name}</strong>
              <span>{where}</span>
              <span className="result-links">
                <a href={page}>
                  Vedeți grupa<span className="sr"> pentru {name}</span>
                </a>
                {pdf && (
                  <a href={pdf}>
                    Fișa PDF<span className="sr"> {name}</span>
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
