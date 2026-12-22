'use client'
import React, { useState } from 'react'
import { KINDS, type Kind, type Lang } from '../i18n'

type Item = { key: number; kind: Kind; langs: Lang[]; node: React.ReactNode }
export type Year = { key: string; items: Item[] }

const roCount = (n: number) =>
  n === 1 ? 'un eveniment' : `${n}${n === 0 || n % 100 >= 20 ? ' de' : ''} evenimente`

/** The past programme by year, with filters. Without JavaScript everything is shown. */
export function Archive({ years, lang }: { years: Year[]; lang: Lang }) {
  const ro = lang === 'ro'
  const [kind, setKind] = useState<Kind | null>(null)
  const [spoken, setSpoken] = useState<Lang | null>(null)
  const fits = (i: Item) => (!kind || i.kind === kind) && (!spoken || i.langs.includes(spoken))
  const shown = years
    .map((y) => ({ ...y, items: y.items.filter(fits) }))
    .filter((y) => y.items.length)
  const count = shown.reduce((n, y) => n + y.items.length, 0)
  const chip = (label: string, on: boolean, act: () => void) => (
    <button aria-pressed={on} className="chip" key={label} onClick={act} type="button">
      {label}
    </button>
  )
  return (
    <>
      <div className="filters">
        <div
          aria-label={ro ? 'Felul evenimentului' : 'Az esemény típusa'}
          className="chips"
          role="group"
        >
          {chip(ro ? 'Toate' : 'Mind', !kind, () => setKind(null))}
          {(Object.keys(KINDS) as Kind[]).map((k) =>
            chip(KINDS[k][lang], kind === k, () => setKind(kind === k ? null : k)),
          )}
        </div>
        <div aria-label={ro ? 'Limba' : 'Nyelv'} className="chips" role="group">
          {chip(ro ? 'În română' : 'Románul', spoken === 'ro', () =>
            setSpoken(spoken === 'ro' ? null : 'ro'),
          )}
          {chip(ro ? 'În maghiară' : 'Magyarul', spoken === 'hu', () =>
            setSpoken(spoken === 'hu' ? null : 'hu'),
          )}
        </div>
        <p aria-live="polite" className="count">
          {ro ? roCount(count) : `${count} esemény`}
        </p>
      </div>
      {shown.map((y) => (
        <section className="year" key={y.key}>
          <h3>{y.key}</h3>
          <div className="cards">
            {y.items.map((i) => (
              <React.Fragment key={i.key}>{i.node}</React.Fragment>
            ))}
          </div>
        </section>
      ))}
      {!count && (
        <p className="empty">
          {ro ? 'Niciun eveniment nu se potrivește. ' : 'Nincs a szűrésnek megfelelő esemény. '}
          <button
            className="textbtn"
            onClick={() => (setKind(null), setSpoken(null))}
            type="button"
          >
            {ro ? 'Arată tot programul' : 'A teljes műsor'}
          </button>
        </p>
      )}
    </>
  )
}
