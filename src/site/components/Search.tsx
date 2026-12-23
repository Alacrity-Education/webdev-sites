'use client'
import Link from 'next/link'
import React, { useEffect, useMemo, useState } from 'react'
import { T } from '../strings'
import type { Lang } from '../types'

/** One product page: title, group, address, and its ingredient blocks with their text. */
export type Entry = { t: string; g: string; h: string; b: { t: string; id: string; w: string }[] }

const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    // The English pages are in American spelling; "flavour" and "colouring" must find them too.
    .replace(/\b(flav|col)our/g, '$1or')
// The last vowels go, so "enzima" also finds "enzime" and "colorant" finds "coloranți".
const stem = (w: string) => (w.length > 4 ? w.replace(/[aeiu]+$/, '') : w)

export const Search: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = T[lang]
  const [q, setQ] = useState('')
  const [index, setIndex] = useState<Entry[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setQ(new URLSearchParams(location.search).get('q') ?? '')
    fetch(lang === 'ro' ? '/cautare.json' : '/search.json')
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => setFailed(true))
  }, [lang])
  const words = useMemo(() => plain(q).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1).map(stem), [q])
  const found = useMemo(() => {
    if (!words.length || !index) return []
    // Every search word must begin a word of the text.
    const has = (text: string) => words.every((w) => ` ${text}`.includes(` ${w}`))
    const norm = (s: string) => plain(s).replace(/[^\p{L}\p{N}]+/gu, ' ')
    return index
      .map((e) => {
        const title = norm(e.t)
        const blocks = e.b.filter((b) => has(norm(`${b.t} ${b.w}`)))
        return { e, blocks, inTitle: has(title) }
      })
      .filter((x) => x.inTitle || x.blocks.length || has(norm(`${x.e.t} ${x.e.g} ${x.e.b.map((b) => `${b.t} ${b.w}`).join(' ')}`)))
      .sort((a, b) => Number(b.inTitle) - Number(a.inTitle))
  }, [words, index])
  const status = !words.length ? '' : failed ? t.failed : !index ? t.loading : !found.length ? t.none : found.length === 1 ? t.foundOne : t.foundMany(found.length)
  return (
    <div className="search-box">
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="q">{t.search}</label>
        <input autoComplete="off" id="q" name="q" onChange={(e) => setQ(e.target.value)} placeholder={t.searchHint} type="search" value={q} />
      </form>
      <p aria-live="polite" className="status">
        {status}
      </p>
      {found.length > 0 && (
        <ul className="results">
          {found.map(({ e, blocks }) => (
            <li key={e.h}>
              <p>
                <Link href={e.h}>{e.t}</Link> <span>{e.g}</span>
              </p>
              {blocks.some((b) => b.id !== 'continut') && (
                <ul>
                  {blocks.filter((b) => b.id !== 'continut').map((b) => (
                    <li key={b.id}>
                      <Link href={`${e.h}#${b.id}`}>{b.t}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
