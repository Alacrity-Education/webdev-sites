'use client'

import { useMemo, useState } from 'react'

import { T, type Lang } from '@/lib/i18n'

export type Entry = { label: string; where: string; href: string; text: string; keywords: string }

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Search over all product groups and products; without a word it shows the full list below. */
export const Catalog = ({ entries, lang, children }: { entries: Entry[]; lang: Lang; children: React.ReactNode }) => {
  const t = T[lang]
  const [query, setQuery] = useState('')
  const index = useMemo(() => entries.map((e) => ({ ...e, name: plain(`${e.label} ${e.where} ${e.keywords}`), text: plain(e.text) })), [entries])
  const words = plain(query).split(/\s+/).filter(Boolean)
  const inName = (e: (typeof index)[number]) => words.every((w) => e.name.includes(w))
  // Names first, then products that only mention the word in their description.
  const found = words.length
    ? [...index.filter(inName), ...index.filter((e) => !inName(e) && words.every((w) => `${e.name} ${e.text}`.includes(w)))]
    : null
  return (
    <>
      <form id={t.searchId} className="search" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="q">{t.search}</label>
        <div>
          <input id="q" type="search" value={query} autoComplete="off" aria-describedby="q-hint" onChange={(e) => setQuery(e.target.value)} />
          {query && <button type="button" className="button" onClick={() => setQuery('')}>{t.clear}</button>}
        </div>
        <p id="q-hint" className="soft">{t.hint}</p>
      </form>
      <p className="found" role="status">{found && (found.length ? t.found.replace('{n}', String(found.length)) : t.none)}</p>
      {found ? (
        <ul className="results">
          {found.map((e) => (
            <li key={e.href}><a href={e.href}>{e.label}</a> <span className="soft">{e.where}</span></li>
          ))}
        </ul>
      ) : (
        children
      )}
    </>
  )
}
