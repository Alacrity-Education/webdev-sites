'use client'
import Link from 'next/link'
import React, { useEffect, useMemo, useState } from 'react'
import { RequestButton } from './RequestButton'

/** Title, detail, category, address, other words, text for the request, length in mm. */
export type Entry = { t: string; k: string; c: string; h: string; w: string; i?: string; n?: number }
type Indexed = Entry & { words: string[]; glued: string; first: string[] }

const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/(\d)\.(?=\d)/g, '$1,')
const split = (s: string) => plain(s).split(/[^a-z0-9,]+|,(?!\d)/).filter(Boolean)
const LIMIT = 40
/** Words that every belt has say nothing. */
const COMMON = new Set(['curea', 'curele', 'de', 'cu', 'pentru', 'din', 'lungime', 'profil', 'mm', 'x'])
// The last vowel goes, so "fulie" also finds "fulii" and "adeziv" finds "adezivi".
const stem = (w: string) => (w.length > 4 && !/\d/.test(w) ? w.replace(/[aeiu]+$/, '') : w)
const number = (w: string) => (/^\d{2,}(,\d+)?$/.test(w) ? Number(w.replace(',', '.')) : null)

const has = (e: Indexed, w: string) => {
  // A length is found only as itself; while it is being typed, two figures are enough.
  if (/^\d{3,}(,\d+)?$/.test(w)) return e.words.includes(w)
  return e.words.some((x) => x.startsWith(w)) || (/\d/.test(w) && /[a-z]/.test(w) && w.length > 3 && e.glued.includes(w))
}
const rank = (e: Indexed, words: string[]) => words.reduce((r, w) => r + (e.first.includes(w) ? 0 : e.first.some((x) => x.startsWith(w)) ? 1 : 2), 0)

export const Search: React.FC = () => {
  const [q, setQ] = useState('')
  const [index, setIndex] = useState<Indexed[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setQ(new URLSearchParams(location.search).get('q') ?? '')
    fetch('/cautare.json')
      .then((r) => r.json())
      .then((list: Entry[]) =>
        setIndex(list.map((e) => ({ ...e, first: split(e.t), words: split(`${e.t} ${e.k} ${e.c} ${e.w}`), glued: plain(`${e.t} ${e.c}`).replace(/[^a-z0-9]/g, '') }))),
      )
      .catch(() => setFailed(true))
  }, [])

  const { words, found, near } = useMemo(() => {
    const typed = split(q)
    const useful = typed.filter((w) => !COMMON.has(w))
    const words = (useful.length ? useful : typed).map(stem)
    if (!words.length || !index) return { words, found: [], near: false }
    const found = index
      .filter((e) => words.every((w) => has(e, w)))
      .map((e) => ({ e, r: rank(e, words) }))
      .sort((a, b) => a.r - b.r)
      .map(({ e }) => e)
    if (found.length) return { words, found, near: false }
    // No belt of exactly this length: the closest lengths of the same profile.
    const wanted = words.map(number).find((n) => n !== null && n >= 100)
    const rest = words.filter((w) => number(w) !== wanted)
    if (!wanted || !rest.length) return { words, found, near: false }
    const close = index
      .filter((e) => e.n && rest.every((w) => e.first.includes(w)))
      .sort((a, b) => Math.abs(a.n! - wanted) - Math.abs(b.n! - wanted))
      .slice(0, 8)
      .sort((a, b) => a.n! - b.n!)
    return { words, found: close, near: close.length > 0 }
  }, [q, index])

  const status = !words.length
    ? ''
    : failed
      ? 'Căutarea nu s-a încărcat. Alegeți o categorie de mai jos.'
      : !index
        ? 'Se încarcă…'
        : near
          ? 'Lungimea căutată nu este în listă. Cele mai apropiate:'
          : found.length === 1
            ? 'Un rezultat'
            : found.length
              ? `${found.length}${found.length % 100 > 19 || found.length % 100 === 0 ? ' de' : ''} rezultate${found.length > LIMIT ? `, primele ${LIMIT} mai jos` : ''}`
              : 'Niciun rezultat. Încercați numai profilul sau sunați la 0727 874 243.'
  return (
    <div className="search-box">
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="q">Căutați după profil, lungime sau cod</label>
        <input autoComplete="off" id="q" name="q" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu: T10 500" type="search" value={q} />
      </form>
      <p aria-live="polite" className="status">
        {status}
      </p>
      {found.length > 0 && (
        <ul className="results">
          {found.slice(0, LIMIT).map((e, n) => (
            <li key={`${e.h}${e.i}${n}`}>
              <div>
                <Link href={e.h}>{e.t}</Link>
                {e.k && <span>{e.k}</span>}
                <small>{e.c}</small>
              </div>
              {e.i && <RequestButton item={e.i} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
