'use client'
import React, { useId, useState } from 'react'
import { type Lang, num, T } from '@/i18n'

export type Row = { key: string; name: string; href: string; useful: number; initial: number | null; l: number; w: number; h: number; payload: number | null }

const VOLUME = [2, 3, 5, 7, 9, 11, 13]
const LENGTH = [1500, 2000, 2500, 3000, 3500, 4000]
const PAYLOAD = [500, 600, 700, 800, 900, 1000]
const FIRST = 10

/** Which vans fit a load: smallest usable volume first. */
export const Finder: React.FC<{ rows: Row[]; lang: Lang }> = ({ rows, lang }) => {
  const t = T[lang].finder
  const id = useId()
  const [min, setMin] = useState({ volume: 0, length: 0, payload: 0 })
  const [all, setAll] = useState(false)
  const found = rows.filter((r) => r.useful >= min.volume && r.l >= min.length && (!min.payload || (r.payload ?? 0) >= min.payload))
  const active = min.volume + min.length + min.payload > 0
  const shown = all ? found : found.slice(0, FIRST)
  const field = (key: keyof typeof min, values: number[], unit: string) => (
    <p>
      <label htmlFor={id + key}>{t[key]}</label>
      <select
        id={id + key}
        onChange={(e) => {
          setMin({ ...min, [key]: Number(e.target.value) })
          setAll(false)
        }}
        value={min[key]}
      >
        <option value={0}>{t.any}</option>
        {values.map((v) => (
          <option key={v} value={v}>
            {num(v, lang)} {unit}
          </option>
        ))}
      </select>
    </p>
  )
  return (
    <div className="finder">
      <div className="finder-form">
        {field('volume', VOLUME, 'm³')}
        {field('length', LENGTH, 'mm')}
        {field('payload', PAYLOAD, 'kg')}
      </div>
      <p aria-live="polite" className="finder-count">
        <strong>{active ? t.count(found.length) : t.total(rows.length)}</strong>
        {active && (
          <button onClick={() => setMin({ volume: 0, length: 0, payload: 0 })} type="button">
            {t.reset}
          </button>
        )}
      </p>
      {found.length ? (
        <table>
          <thead>
            <tr>
              <th scope="col">{t.vol}</th>
              <th scope="col">{t.model}</th>
              <th scope="col">{t.size}</th>
              <th scope="col">{t.pay}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.key}>
                <td className="f-vol">{num(r.useful, lang)} m³</td>
                <th className="f-name" scope="row">
                  <a href={r.href}>{r.name}</a>
                  {r.initial !== null && <span>{t.from(num(r.initial, lang))}</span>}
                </th>
                <td className="f-size">
                  {num(r.l, lang)} × {num(r.w, lang)} × {num(r.h, lang)} mm
                </td>
                <td className="f-pay" data-label={`${t.pay}: `}>{r.payload === null ? T[lang].notGiven : `${num(r.payload, lang)} kg`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>{t.none}</p>
      )}
      {found.length > shown.length && (
        <button className="btn btn-line" onClick={() => setAll(true)} type="button">
          {t.all(found.length)}
        </button>
      )}
    </div>
  )
}
