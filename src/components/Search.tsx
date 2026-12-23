'use client'

import React, { useId, useRef, useState } from 'react'
import { hasTemperature, type Lang, plain, T, terms } from '@/i18n'
import type { Category } from '@/types'

type Entry = { name: string; code: string; category: string; href: string; temperature: boolean; head: string; all: string }
const SHOWN = 10

/** All products of one language, loaded when the visitor starts to type. */
const load = async (lang: Lang, base: string): Promise<Entry[]> => {
  const file = lang === 'ro' ? await import('../../content/catalog/ro.json') : await import('../../content/catalog/de.json')
  return (file.default as unknown as Category[]).flatMap((c) =>
    c.groups.flatMap((g) =>
      g.items.map((p) => {
        const head = plain([p.name, ...p.rows.map((r) => r[0])].join(' '))
        return {
          name: p.name,
          code: p.rows[0]?.[0] ?? '',
          category: c.name,
          href: `${base}/${c.slug}#p${p.id}`,
          temperature: hasTemperature(p),
          head,
          all: `${head} ${plain([c.name, g.title ?? '', p.text].join(' '))}`,
        }
      }),
    ),
  )
}

export function Search({ lang, base }: { lang: Lang; base: string }) {
  const t = T[lang]
  const id = useId()
  const loading = useRef<Promise<void>>(undefined)
  const [entries, setEntries] = useState<Entry[]>()
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')
  const start = () => {
    loading.current ??= load(lang, base).then(
      (e) => {
        setEntries(e)
        setFailed(false)
      },
      () => {
        setFailed(true)
        loading.current = undefined
      },
    )
  }
  const words = terms(query)
  // First the exact code ("LOS 120" before "LOS 1200"), then names and codes, then descriptions.
  const found = words.length && entries ? entries.filter((e) => words.every((w) => e.all.includes(w))) : []
  const inHead = (e: Entry) => words.every((w) => e.head.includes(w))
  const phrase = plain(query).trim()
  const rank = (e: Entry) => (` ${e.head} `.includes(` ${phrase} `) ? 0 : inHead(e) ? 1 : 2)
  const sorted = [...found].sort((a, b) => rank(a) - rank(b))

  return (
    <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
      <label htmlFor={id}>{t.search}</label>
      <input
        autoComplete="off"
        id={id}
        onChange={(e) => {
          start()
          setQuery(e.target.value)
        }}
        onFocus={start}
        placeholder={t.example}
        type="search"
        value={query}
      />
      <div aria-live="polite">
        {failed && <p className="search-said">{t.failed}</p>}
        {!!words.length && entries && (
          <p className="search-said">
            {!found.length ? t.none : found.length > SHOWN ? t.first.replace('{n}', `${SHOWN}`).replace('{all}', `${found.length}`) : null}
          </p>
        )}
      </div>
      {!!sorted.length && (
        <ul className="results">
          {sorted.slice(0, SHOWN).map((e) => (
            <li key={e.href}>
              <a href={e.href}>
                <strong>{e.name}</strong>
                <span>
                  {e.code} · {e.category}
                </span>
                {e.temperature && <span>{t.temperature}</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}
