'use client'
import { useSearchParams } from 'next/navigation'
import React, { useEffect, useMemo, useState } from 'react'
import type { Family, Lang, Part, Stock } from '@/types'
import { Parts } from './Parts'
import { FAMILIES, PHONE, T } from './strings'

const LIMIT = 48
const ORDER: Family[] = ['curele', 'loctite', 'simeringuri', 'rulmenti']
/** Other words people type for a family, without diacritics. */
const WORDS: Record<Family, string> = {
  curele: 'curea curele belt belts',
  loctite: 'loctite adeziv adezivi adhesive',
  simeringuri: 'sim simering simeringuri seal seals',
  rulmenti: 'rulment rulmenti bearing bearings',
}

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
/** "17*1500 LI", "17 x 1500" and "17×1500" are the same size; spaces and dashes in a code do not count. */
const tight = (s: string) =>
  fold(s)
    .replace(/(\d)\s*[*×]\s*(?=\d)/g, '$1x')
    .replace(/[^a-z0-9]/g, '')

type Row = { part: Part; family: Family; code: string; words: string }

export const Finder: React.FC<{ lang: Lang; family?: Family; examples: string[] }> = ({ lang, family, examples }) => {
  const t = T[lang]
  const params = useSearchParams()
  const [q, setQ] = useState('')
  const [fam, setFam] = useState<Family | ''>(family ?? '')
  const [brand, setBrand] = useState('')
  const [all, setAll] = useState(false)
  const [rows, setRows] = useState<Row[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setQ(params.get('q') ?? '')
    setBrand(params.get('marca') ?? '')
  }, [params])

  useEffect(() => {
    import('../../content/catalog/stoc.json')
      .then((m) => {
        const stock = m.default as unknown as Stock
        setRows(
          stock.families.flatMap(({ family: f, groups }) =>
            groups.flatMap(({ items }) =>
              items.map((part) => ({ part, family: f, code: tight(part[0]), words: `${WORDS[f]} ${part.slice(1).map((p) => fold(p ?? '')).join(' ')}` })),
            ),
          ),
        )
      })
      .catch(() => setFailed(true))
  }, [])

  const asked = q.trim() !== '' || brand !== ''
  const found = useMemo(() => {
    if (!rows || !asked) return []
    const whole = tight(q)
    // "ct" stands before every belt code in the company's own list.
    const words = q.trim().split(/\s+/).filter((w) => tight(w) && fold(w) !== 'ct')
    return rows
      .filter(
        (r) =>
          (!fam || r.family === fam) &&
          (!brand || r.part[1].toLowerCase() === brand.toLowerCase()) &&
          (r.code.includes(whole) || (words.length > 0 && words.every((w) => r.code.includes(tight(w)) || r.words.includes(fold(w))))),
      )
      .sort((a, b) => Number(b.code.startsWith(whole)) - Number(a.code.startsWith(whole)))
  }, [rows, asked, q, fam, brand])

  const change = (value: string) => {
    setQ(value)
    setAll(false)
  }
  const shown = all ? found : found.slice(0, LIMIT)

  return (
    <div className="finder" id="cautare">
      <form action={t.products} className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <div className="search-field">
          <label htmlFor="q">{t.label}</label>
          <input autoComplete="off" id="q" name="q" onChange={(e) => change(e.target.value)} type="search" value={q} />
        </div>
        {!family && (
          <div className="search-field search-family">
            <label htmlFor="familie">{t.family}</label>
            <select id="familie" onChange={(e) => setFam(e.target.value as Family | '')} value={fam}>
              <option value="">{t.allFamilies}</option>
              {ORDER.map((f) => (
                <option key={f} value={f}>
                  {FAMILIES[lang][f]}
                </option>
              ))}
            </select>
          </div>
        )}
      </form>
      <p className="examples">
        {brand ? (
          <button className="tag" onClick={() => setBrand('')} type="button">
            {brand} <span aria-hidden="true">×</span>
            <span className="sr">{lang === 'ro' ? ', scoateți filtrul' : ', remove filter'}</span>
          </button>
        ) : (
          <>
            {t.try}{' '}
            {examples.map((e) => (
              <button className="tag" key={e} onClick={() => change(e)} type="button">
                {e}
              </button>
            ))}
          </>
        )}
      </p>
      <div aria-live="polite" className="results-head">
        {asked && !rows && !failed && <p>{t.loading}</p>}
        {asked && (failed || (rows && !found.length)) && (
          <p>
            {failed ? t.failed : t.none} <a href={PHONE.href}>{PHONE.label}</a>
          </p>
        )}
        {found.length > 0 && (
          <p>
            <strong>{t.found(found.length).replace(/^./, (c) => c.toUpperCase())}.</strong> {t.pick}
          </p>
        )}
      </div>
      {shown.length > 0 && <Parts items={shown.map((r) => r.part)} lang={lang} />}
      {shown.length < found.length && (
        <button className="btn btn-line" onClick={() => setAll(true)} type="button">
          {t.more(found.length)}
        </button>
      )}
    </div>
  )
}
