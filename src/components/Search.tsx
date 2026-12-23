'use client'
import Link from 'next/link'
import React, { useEffect, useMemo, useState } from 'react'
import { count } from './price'

/** t: name, p: price or kind, c: laboratory, h: address, w: more words to find it by. */
export type Entry = { t: string; p: string; c: string; h: string; w: string }
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
const LIMIT = 30

/** Finds laboratories, equipment, article codes and documents. */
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
    // The last vowel goes, so "motoare" also finds "motor" and "stand" finds "standuri".
    const words = plain(q)
      .split(/[\s,]+/)
      .filter(Boolean)
      .map((w) => (w.length > 5 ? w.replace(/(oare|uri|ele|ul|a|e|i|u)$/, '') : w))
    if (!words.length || !index) return []
    const inName = (e: Entry) => words.every((w) => plain(e.t).includes(w))
    return index.filter((e) => words.every((w) => e.w.includes(w))).sort((a, b) => Number(inName(b)) - Number(inName(a)))
  }, [q, index])
  const status = !q.trim()
    ? ''
    : failed
      ? 'Căutarea nu s-a încărcat. Alegeți un laborator din lista de mai jos.'
      : !index
        ? 'Se încarcă…'
        : found.length
          ? `${count(found.length, 'Un rezultat', 'rezultate')}${found.length > LIMIT ? `, primele ${LIMIT} mai jos` : ''}`
          : 'Niciun rezultat. Încercați un cuvânt mai scurt sau sunați la 0771 693 707.'
  return (
    <div className="search-box">
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="q">Căutați un echipament sau un cod</label>
        <input autoComplete="off" id="q" name="q" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu: cutie de viteze" type="search" value={q} />
      </form>
      <p aria-live="polite" className="status">
        {status}
      </p>
      {found.length > 0 && (
        <ul className="results">
          {found.slice(0, LIMIT).map((e) => (
            <li key={e.h + e.t}>
              {/^https?:/.test(e.h) ? <a href={e.h}>{e.t}</a> : <Link href={e.h}>{e.t}</Link>}
              <span>{e.c}</span>
              <span>{e.p}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
