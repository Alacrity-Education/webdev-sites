'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import type { Model } from '@/types'
import { modelHref, plain, searchHref } from '@/utilities/catalog'

/** cautare.json: `m` lists makes with their models, `x` the other pages and products. */
export type Index = {
  m: { n: string; k: string; h: string; s: [string, Model[]][] }[]
  x: { n: string; k: string; h: string }[]
}
type Entry = { t: string; k: string; h: string; name: string[]; rest: string[]; id: string }
type Hit = Pick<Entry, 't' | 'k' | 'h'>

const LIMIT = 30
const NOISE = new Set(['piese', 'piesa', 'pentru', 'seria', 'model', 'modelul', 'marca', 'de', 'la'])
// "excavatoare" and "excavator" are the same word here.
const split = (s: string) =>
  plain(s)
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => w.replace(/oare$/, 'or'))
/** The last vowel of a longer word goes, so "combine" also finds "combină" and "filtru" finds "filtre". */
const stem = (w: string) => (w.length > 4 && !/\d/.test(w) ? w.replace(/[aeu]$/, '') : w)
const flat = (s: string) => plain(s).replace(/[^a-z0-9]/g, '')

const read = (i: Index): Entry[] => [
  ...i.m.flatMap((m) => [
    { t: m.n, k: m.k, h: m.h, name: split(m.n), rest: split(`${m.n} ${m.k}`), id: flat(m.n) },
    ...m.s.flatMap(([series, models]) =>
      models.map((x) => ({
        t: `${m.n} ${x[0].replace(new RegExp(`^${m.n} `, 'i'), '')}`,
        k: `${m.k}, ${series[0]!.toLowerCase()}${series.slice(1)}`,
        h: modelHref(x),
        name: split(x[0]),
        rest: split(`${m.n} ${m.k} ${series}`),
        id: flat(x[0]),
      })),
    ),
  ]),
  ...i.x.map((x) => ({ ...x, t: x.n, name: split(x.n), rest: split(x.k), id: flat(x.n) })),
]

/** Every word must be found. Whole words in the model's name count most, then beginnings, then parts. */
const score = (e: Entry, words: string[]) => {
  let sum = 0
  for (const w of words) {
    const p = e.name.includes(w) || e.id === w ? 8 : e.name.some((n) => n.startsWith(w)) ? 5 : e.rest.some((r) => r.startsWith(w)) ? 4 : e.id.includes(w) ? 2 : 0
    if (!p) return 0
    sum += p
  }
  return sum - e.name.length / 10
}

let loading: Promise<Entry[]> | undefined
const load = () =>
  (loading ??= fetch('/cautare.json')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((i: Index) => read(i))
    .catch((e) => {
      loading = undefined
      throw e
    }))

/** One box for a model or a part number. Models open their list of parts, numbers the catalogue's own search. */
export const Finder: React.FC<{ inline?: boolean }> = ({ inline }) => {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(!!inline)
  const [list, setList] = useState<Entry[] | null>(null)
  const [failed, setFailed] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  const start = () => {
    setFailed(false)
    load().then(setList, () => setFailed(true))
  }
  useEffect(() => {
    if (!inline) return
    setQ(new URLSearchParams(location.search).get('q') ?? '')
    start()
  }, [inline])
  useEffect(() => {
    if (inline || !open) return
    const away = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
    }
  }, [inline, open])

  const words = useMemo(() => split(q)
        .filter((w) => !NOISE.has(w))
        .map(stem), [q])
  const found = useMemo<Hit[]>(() => {
    if (!words.length || !list) return []
    return list
      .map((e, i) => ({ e, i, s: score(e, words) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.i - b.i)
      .map((x) => x.e)
  }, [words, list])

  const asked = words.length > 0
  const status = !asked
    ? ''
    : failed
      ? 'Lista de modele nu s-a încărcat. Căutați direct în catalog.'
      : !list
        ? 'Se încarcă…'
        : found.length > LIMIT
          ? `Primele ${LIMIT} potriviri. Scrieți și marca, pentru mai puține.`
          : found.length === 1
            ? 'O potrivire'
            : found.length
              ? `${found.length}${found.length > 19 ? ' de' : ''} potriviri`
              : 'Niciun model cu acest nume.'
  const results = asked && open && (
    <div className="finder-results">
      <p aria-live="polite">{status}</p>
      <ul>
        {found.slice(0, LIMIT).map((e) => (
          <li key={e.h + e.t}>
            <a href={e.h}>
              <strong>{e.t}</strong> <span>{e.k}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="finder-code" href={searchHref(q)}>
        Caută „{q.trim()}” ca denumire sau cod de piesă
        <span aria-hidden="true"> ↗</span>
        <span className="sr"> (pe alt site)</span>
      </a>
    </div>
  )
  return (
    <div
      className={inline ? 'finder finder-inline' : 'finder'}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !inline) {
          setOpen(false)
          box.current?.querySelector('input')?.focus()
        }
      }}
      ref={box}
    >
      <form action="/produse" onSubmit={(e) => {
          // Not a model: a part number or a part's name goes to the catalogue's own search.
          const code = words.length > 0 && list && !found.length
          if (inline || code) e.preventDefault()
          if (code) location.href = searchHref(q)
        }} role="search">
        <label htmlFor="q">Modelul utilajului sau codul piesei</label>
        <div>
          <input
            autoComplete="off"
            id="q"
            name="q"
            onChange={(e) => {
              setQ(e.target.value)
              setOpen(true)
              start()
            }}
            onFocus={() => {
              setOpen(true)
              start()
            }}
            placeholder="de exemplu: Fiat 55-46"
            type="search"
            value={q}
          />
          <button className="btn btn-dark" type="submit">
            Caută
          </button>
        </div>
      </form>
      {results}
    </div>
  )
}
