'use client'
import React, { useRef, useState } from 'react'
import type { Lang } from '@/types'

/** Written by a script from the company's product list: [name, code, category], [brand, path, address]. */
type Catalog = { base: string; tail: string; brands: string[]; cats: [number, string, string][]; items: [string, string, number][] }
type Entry = { name: string; code: string; where: string; href: string; key: string }

const T = {
  ro: {
    label: 'Denumirea sau codul produsului',
    go: 'Caută',
    hint: 'De exemplu: Altivar 71, JXF, disjunctor C60N, doze.',
    wait: 'Se încarcă lista de produse…',
    none: 'Niciun produs cu aceste cuvinte. Încercați un cod mai scurt sau sunați la 0248 223 249.',
    failed: 'Lista nu s-a putut încărca. Deschideți catalogul pe site-ul firmei:',
    count: (n: number) => (n === 1 ? 'Un produs găsit.' : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} produse găsite.`),
    first: (n: number) => ` Primele ${n} sunt mai jos; adăugați un cuvânt pentru o listă mai scurtă.`,
    code: 'Cod',
    external: 'pe alt site',
    after: 'Fiecare produs se deschide în catalogul firmei, unde completați cantitatea și îl adăugați în cererea de ofertă.',
  },
  en: {
    label: 'Product name or code',
    go: 'Search',
    hint: 'For example: Altivar 71, JXF, C60N. Product names are in Romanian.',
    wait: 'Loading the product list…',
    none: 'No product with these words. Try a shorter code or call +40 248 223 249.',
    failed: 'The list could not be loaded. Open the catalogue on the company’s site:',
    count: (n: number) => (n === 1 ? 'One product found.' : `${n} products found.`),
    first: (n: number) => ` The first ${n} are below; add a word for a shorter list.`,
    code: 'Code',
    external: 'on another site',
    after: 'Each product opens in the company’s catalogue, where you fill in the quantity and add it to your offer request.',
  },
}
const SHOWN = 40
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export const CatalogSearch: React.FC<{ title: string; id?: string; tone?: 'pale'; lang: Lang }> = ({ title, id, tone, lang }) => {
  const t = T[lang]
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState<Entry[] | null>(null)
  const [failed, setFailed] = useState(false)
  const asked = useRef(false)

  const load = async () => {
    if (asked.current) return
    asked.current = true
    try {
      const res = await fetch('/catalog.json')
      if (!res.ok) throw new Error(String(res.status))
      const c = (await res.json()) as Catalog
      const tail = lang === 'en' ? c.tail.replace('lang=ro', 'lang=en') : c.tail
      setIndex(
        c.items.map(([name, code, cat]) => {
          const [brand, path, address] = c.cats[cat]!
          const where = `${c.brands[brand]} / ${path}`
          return { name, code, where, href: `${c.base}${address}${tail}`, key: plain(`${name} ${code} ${where}`) }
        }),
      )
      setFailed(false)
    } catch {
      asked.current = false
      setFailed(true)
    }
  }

  const words = plain(query).split(/\s+/).filter(Boolean)
  const active = words.join('').length > 1
  // Word endings are ignored, so a plural finds the singular and the other way round.
  const found = active && index ? index.filter((e) => words.every((w) => e.key.includes(w) || (w.length > 4 && e.key.includes(w.slice(0, w.length > 8 ? -4 : -1))))) : null

  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
      <div className="wrap search">
        <h2>{title}</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void load()
          }}
          role="search"
        >
          <label htmlFor="produs">{t.label}</label>
          <div className="search-row">
            <input
              aria-describedby="produs-ajutor"
              autoComplete="off"
              id="produs"
              onChange={(e) => {
                setQuery(e.target.value)
                void load()
              }}
              onFocus={() => void load()}
              type="search"
              value={query}
            />
            <button className="btn" type="submit">
              {t.go}
            </button>
          </div>
          <p className="note" id="produs-ajutor">
            {t.hint}
          </p>
        </form>
        <div aria-live="polite" role="status">
          {active && failed && (
            <p>
              {t.failed} <a href={`https://www.general-industry.ro/distributie.php?lang=${lang}`}>www.general-industry.ro</a>
            </p>
          )}
          {active && !index && !failed && <p>{t.wait}</p>}
          {found && (
            <p>
              <strong>{found.length ? t.count(found.length) : t.none}</strong>
              {found.length > SHOWN && t.first(SHOWN)}
            </p>
          )}
        </div>
        {!!found?.length && (
          <>
            <ul className="results">
              {found.slice(0, SHOWN).map((e, i) => (
                <li key={`${e.code}-${i}`}>
                  <a href={e.href}>
                    {e.name}
                    <span aria-hidden="true" className="ext">
                      {'\u2060\u00a0↗'}
                    </span>
                    <span className="sr"> ({t.external})</span>
                  </a>
                  <span className="note">
                    {e.code !== e.name && `${t.code} ${e.code} · `}
                    {e.where}
                  </span>
                </li>
              ))}
            </ul>
            <p className="note">{t.after}</p>
          </>
        )}
      </div>
    </section>
  )
}
