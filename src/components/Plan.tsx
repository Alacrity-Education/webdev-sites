'use client'
import React, { useState } from 'react'
import { T, tel, tight, type Lang } from '@/site/strings'
import type { Compartment } from '@/types'

/**
 * The hall seen from above, after the published ground-floor plan: 15 bays, two rows.
 * Each compartment is a button; the choice goes into the subject and text of an e-mail.
 * Numbers are bays: where it starts, how many it takes, where its offices and its door are.
 */
const SHAPE: Record<string, { from: number; bays: number; row: 1 | 2; door: number }> = {
  C5: { from: 1, bays: 3, row: 1, door: 0 },
  C4: { from: 4, bays: 3, row: 1, door: 2 },
  C3: { from: 7, bays: 3, row: 1, door: 0 },
  C2: { from: 10, bays: 3, row: 1, door: 2 },
  C1: { from: 13, bays: 2, row: 1, door: 0 },
  C6: { from: 1, bays: 3, row: 2, door: 0 },
  C7: { from: 4, bays: 3, row: 2, door: 2 },
  C8: { from: 7, bays: 3, row: 2, door: 0 },
  C9: { from: 10, bays: 3, row: 2, door: 2 },
  C10: { from: 13, bays: 3, row: 2, door: 0 },
}

export const Plan: React.FC<{ items: Compartment[]; lang: Lang; email: string; phone: string }> = ({ items, lang, email, phone }) => {
  const [chosen, setChosen] = useState<string[]>([])
  const t = T[lang].plan
  const num = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, lang === 'ro' ? '.' : ',')
  const picked = items.filter((i) => chosen.includes(i.id))
  const names = picked.map((i) => i.id).join(', ')
  const total = `${num(picked.reduce((sum, i) => sum + i.area, 0))} m²`
  const toggle = (id: string) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))
  const body = `${t.body} ${names ? `${t.list}: ${names} (${total}).` : t.any}\n${names ? t.bodyEnd : ''}`
  const mail = `mailto:${email}?subject=${encodeURIComponent(`${t.subject}${names ? `: ${names}` : ''}`)}&body=${encodeURIComponent(body)}`
  return (
    <div className="plan-box">
      <div aria-label={t.group} className="plan" role="group">
        {items.map(({ id, area }) => {
          const s = SHAPE[id]!
          const bay = 100 / s.bays
          return (
            <button
              aria-pressed={chosen.includes(id)}
              className={`unit unit-${s.row}`}
              key={id}
              onClick={() => toggle(id)}
              style={{ gridColumn: `${s.from} / span ${s.bays}`, gridRow: s.row }}
              type="button"
            >
              <span aria-hidden="true" className="unit-office" style={{ left: `${s.door ? 0 : bay}%`, width: `${100 - bay}%` }} />
              <span aria-hidden="true" className="unit-door" style={{ left: `${s.door * bay + bay / 2}%` }} />
              <span className="unit-name">{id}</span>
              <span className="unit-area">
                {num(area)}
                <span className="unit-m"> m²</span>
              </span>
            </button>
          )
        })}
        <span aria-hidden="true" className="unit-block" />
      </div>
      <ul className="legend">
        <li>
          <span aria-hidden="true" className="key key-office" /> {t.office}
        </li>
        <li>
          <span aria-hidden="true" className="key key-door" /> {tight(t.door)}
        </li>
        <li className="legend-m">{t.unit}</li>
      </ul>
      <div className="choice">
        <p aria-live="polite">
          {names ? (
            <>
              {t.chosen} <strong>{names}</strong>: <strong>{tight(total)}</strong> {t.total}.
            </>
          ) : (
            t.hint
          )}
        </p>
        <p className="actions">
          <a className="btn" href={mail}>
            {t.mail}
          </a>
          <a className="btn btn-line" href={tel(phone)}>
            {tight(phone)}
          </a>
          {names && (
            <button className="btn btn-plain" onClick={() => setChosen([])} type="button">
              {t.clear}
            </button>
          )}
        </p>
      </div>
    </div>
  )
}
