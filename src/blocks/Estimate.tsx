'use client'
import React, { useId, useState } from 'react'
import { T } from '@/i18n'
import type { Lang } from '@/types'

type Item = { label: string; unit: 'm2' | 'm'; per: number; about?: boolean; pallet: number }

/** Pieces and pallets from the company's own figures: pieces per m² (or per metre of height) and pieces per pallet. */
export const Estimate: React.FC<{ lang: Lang; title: string; text: string; note: string; start: number; amount: number; items: Item[] }> = ({ lang, title, text, note, start, amount, items }) => {
  const t = T[lang].calc
  const id = useId()
  const [pick, setPick] = useState(start)
  const [typed, setTyped] = useState(String(amount))
  const item = items[pick]!
  // "1.000" and "1 000" are a thousand in both languages; a comma, or any other point, marks decimals.
  const plain = typed.replace(/\s/g, '')
  const digits = (/^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(plain) ? plain.replace(/\./g, '') : plain).replace(',', '.')
  const n = /^(\d+\.?\d*|\.\d+)$/.test(digits) ? Number(digits) : NaN
  const ok = n > 0 && n <= 100000
  const pieces = ok ? Math.ceil(n * item.per - 1e-9) : 0
  const full = Math.floor(pieces / item.pallet)
  const rest = pieces % item.pallet
  const num = (v: number) => String(v).replace(/\B(?=(\d{3})+$)/g, lang === 'ro' ? '.' : '\u00a0')
  // Romanian puts "de" after the number, except when it ends in 01 to 19.
  const of = (v: number) => (lang === 'ro' && (v % 100 === 0 || v % 100 >= 20) ? `${num(v)} de` : num(v))
  const about = item.about ? t.about : ''
  return (
    <section className="estimate" id="mennyiseg">
      <div className="wrap">
        <div className="estimate-text">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="estimate-form">
          <label htmlFor={`${id}p`}>{t.product}</label>
          <select id={`${id}p`} onChange={(e) => setPick(Number(e.target.value))} value={pick}>
            {items.map((i, k) => (
              <option key={k} value={k}>
                {i.label}
              </option>
            ))}
          </select>
          <label htmlFor={`${id}n`}>{t[item.unit]}</label>
          <input aria-describedby={`${id}o`} aria-invalid={!ok} autoComplete="off" id={`${id}n`} inputMode="decimal" onChange={(e) => setTyped(e.target.value)} type="text" value={typed} />
          <output aria-live="polite" htmlFor={`${id}p ${id}n`} id={`${id}o`}>
            {ok ? (
              <>
                <strong>
                  {about}
                  {of(pieces)} {pieces === 1 && lang === 'ro' ? 'bucată' : t.pieces}
                </strong>
                <span>
                  {full === 0
                    ? t.under
                    : `${about}${of(full)} ${full === 1 && lang === 'ro' ? 'palet plin' : t.full}` +
                      (rest > 0 ? ` ${t.and} ${of(rest)} ${rest === 1 && lang === 'ro' ? 'bucată' : t.left}` : '')}
                </span>
                <span className="estimate-basis">
                  {t.basis}: {item.about ? '~' : ''}
                  {item.per} {item.unit === 'm2' ? t.perM2 : t.perM}, {item.pallet} {t.perPallet}
                </span>
              </>
            ) : (
              t.bad
            )}
          </output>
        </div>
        <p className="note">{note}</p>
      </div>
    </section>
  )
}
