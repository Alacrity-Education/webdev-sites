'use client'

import { useId, useMemo, useRef, useState } from 'react'

/** [name, place in the catalogue, page, data sheet or '', note] from /catalog.json. */
type Row = [string, string, string, string, string]
type List = { rows: Row[]; /** what each page holds, by its address */ what: Record<string, string> }
const MAX = 24

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
/** "gfc10/21", "GFC 10-21" and "gfc 1021" find the same product. */
const tight = (s: string) => plain(s).replace(/[^a-z0-9]/g, '')
/** Romanian endings differ ("perdea", "perdele"), so long words count by their first five letters. */
const stem = (w: string) => (/^[a-z]{6,}$/.test(w) ? w.slice(0, 5) : w)

/** Finds a product by its model name or by the group it belongs to. The list loads at the first use. */
export const ModelSearch: React.FC<{ hint: string }> = ({ hint }) => {
  const id = useId()
  const [query, setQuery] = useState('')
  const [list, setList] = useState<List | null>(null)
  const [failed, setFailed] = useState(false)
  const asked = useRef(false)
  const load = () => {
    if (asked.current) return
    asked.current = true
    setFailed(false)
    fetch('/catalog.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setList)
      .catch(() => {
        asked.current = false
        setFailed(true)
      })
  }
  const index = useMemo(
    () => list?.rows.map((r) => ({ r, name: plain(r[0]), tight: tight(r[0]), own: plain(`${r[0]} ${r[1]} ${r[4]}`), page: plain(list.what[r[2].split('#')[0]!] ?? '') })),
    [list],
  )
  const q = tight(query)
  const found = useMemo(() => {
    if (!index || q.length < 2) return null
    const text = plain(query).trim()
    const words = text.split(/\s+/).map(stem)
    const rank = (e: (typeof index)[number]) =>
      e.tight.startsWith(q) ? 0 : e.name.includes(text) || (/\d/.test(q) && e.tight.includes(q)) ? 1 : words.every((w) => e.own.includes(w)) ? 2 : words.every((w) => e.own.includes(w) || e.page.includes(w)) ? 3 : 4
    return index
      .map((e) => ({ r: e.r, rank: rank(e) }))
      .filter((e) => e.rank < 4)
      .sort((x, y) => x.rank - y.rank)
      .map((e) => e.r)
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
