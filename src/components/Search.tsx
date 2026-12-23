'use client'
import React, { useEffect, useMemo, useState } from 'react'

export type Entry = { t: string; k: string; c: string; h: string; w: string }
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    // One "detector", many "detectoare".
    .replace(/toare(?![a-z])/g, 'tor')
const LIMIT = 40

/** Searches names, catalogue codes and materials in all categories. */
export const Search: React.FC<{ phone: string }> = ({ phone }) => {
  const [q, setQ] = useState('')
  const [index, setIndex] = useState<Entry[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setQ(new URLSearchParams(location.search).get('q') ?? '')
    fetch('/cautare.json')
      .then((r) => r.json())
      .then((list: Entry[]) => setIndex(list.map((e) => ({ ...e, w: plain(`${e.t} ${e.k} ${e.c} ${e.w}`) }))))
      .catch(() => setFailed(true))
  }, [])
  // The last vowels go, so "casca" also finds "casti" and "manusa" finds "manusi".
  const words = plain(q)
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (w.length > 4 ? w.replace(/[aeiu]+$/, '') : w))
  const found = useMemo(() => {
    if (!words.length || !index) return []
    // Names that begin with the word first, then other names, then products that mention it as typed, then the rest.
    const hit = index.filter((e) => words.every((w) => e.w.includes(w)))
    const inName = (e: Entry) => words.every((w) => plain(e.t).includes(w))
    const rank = (e: Entry) => (!inName(e) ? (e.w.includes(plain(q).trim()) ? 2 : 3) : plain(e.t).startsWith(words[0]!) ? 0 : 1)
    return hit.map((e) => ({ e, r: rank(e) })).sort((a, b) => a.r - b.r).map(({ e }) => e)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, index])
  const status = !words.length
    ? ''
    : failed
      ? 'Căutarea nu s-a încărcat. Alegeți o categorie de mai jos.'
      : !index
        ? 'Se încarcă…'
        : found.length
          ? found.length === 1
            ? 'Un rezultat'
            : `${found.length}${found.length % 100 > 19 || found.length % 100 === 0 ? ' de' : ''} rezultate${found.length > LIMIT ? `, primele ${LIMIT} mai jos` : ''}`
          : `Niciun rezultat. Încercați un cuvânt mai scurt sau sunați la ${phone}.`
  return (
    <div className="search-box">
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="q">Căutați un produs</label>
        <input autoComplete="off" id="q" name="q" onChange={(e) => setQ(e.target.value)} placeholder="ex.: bocanci S3 sau 331-1" type="search" value={q} />
      </form>
      <p aria-live="polite" className="status">
        {status}
      </p>
      {found.length > 0 && (
        <ul className="results">
          {found.slice(0, LIMIT).map((e) => (
            <li key={e.h + e.t}>
              {/* A plain link: the browser marks the product (:target) only after a full page load. */}
              <a href={e.h}>{e.t}</a>
              <span>{e.k}</span>
              <small>{e.c}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
