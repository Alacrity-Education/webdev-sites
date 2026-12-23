'use client'
import React, { useEffect, useMemo, useState } from 'react'

/** t: name, p: price, c: category, h: address, w: words to search */
export type Entry = { t: string; p: string; c: string; h: string; w: string }
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u2060]/g, '')
    .replace(/\u00a0/g, ' ')
    .replace(/(\d),(\d)/g, '$1.$2')
    // "10-0", "TF-11112-2" and "7.25 mm" can be typed with or without the hyphen or the space
    .replace(/(\d)\s+(mm|cm|ml|g)\b/gi, '$1$2')
    .toLowerCase()
const LIMIT = 60

/** Searches models, codes, names and descriptions in the whole price list. */
export const Search: React.FC = () => {
  const [q, setQ] = useState('')
  const [index, setIndex] = useState<Entry[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setQ(new URLSearchParams(location.search).get('q') ?? '')
    fetch('/cautare.json')
      .then((r) => r.json())
      .then((list: Entry[]) => setIndex(list.map((e) => ({ ...e, w: plain(`${e.t} ${e.c} ${e.w}`) }))))
      .catch(() => setFailed(true))
  }, [])
  const found = useMemo(() => {
    // Without the last vowels "pensa" also finds "pense", and "canula" finds "canule".
    const words = plain(q)
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => (w.length > 4 && !/\d/.test(w) ? w.replace(/[aeiu]+$/, '') : w))
    if (!words.length || !index) return []
    const rank = (e: Entry) => {
      const name = plain(e.t)
      return words.every((w) => name.split(' ').includes(w)) ? 0 : words.every((w) => name.includes(w)) ? 1 : 2
    }
    return index
      .filter((e) => words.every((w) => e.w.includes(w)))
      .map((e) => ({ e, r: rank(e) }))
      .sort((a, b) => a.r - b.r)
      .map(({ e }) => e)
  }, [q, index])
  const n = found.length
  const status = !q.trim()
    ? ''
    : failed
      ? 'Căutarea nu s-a încărcat. Alegeți o categorie de mai jos.'
      : !index
        ? 'Se încarcă…'
        : n
          ? `${n === 1 ? 'Un rezultat' : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} rezultate`}${n > LIMIT ? `, primele ${LIMIT} mai jos` : ''}`
          : 'Niciun rezultat. Încercați un cuvânt mai scurt sau sunați la 0737 784 521.'
  return (
    <div className="search-box">
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="q">Căutați după model, cod sau denumire</label>
        <input autoComplete="off" id="q" name="q" onChange={(e) => setQ(e.target.value)} placeholder="ex. MSL22" type="search" value={q} />
      </form>
      <p aria-live="polite" className="status">
        {status}
      </p>
      {n > 0 && (
        <ul className="results">
          {found.slice(0, LIMIT).map((e) => (
            <li key={e.h}>
              <a href={e.h}>{e.t}</a>
              <span>{e.c}</span>
              <strong>{e.p}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
