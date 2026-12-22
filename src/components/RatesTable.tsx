'use client'
import React from 'react'
import { UI } from '@/i18n'
import { dayNumber, monthName } from '@/lib/dates'
import { useNow } from '@/lib/useNow'
import type { Rates } from '@/types'

const t = UI.ro

/** "21 noiembrie – 23 decembrie 2026"; a line can only break after the dash. */
const range = ({ from, to }: Rates['periods'][number]) => {
  const part = (ymd: string, year: boolean) => [dayNumber(ymd), monthName(ymd), ...(year ? [ymd.slice(0, 4)] : [])].join('\u00a0')
  return `${part(from, from.slice(0, 4) !== to.slice(0, 4))}\u00a0– ${part(to, true)}`
}

/** The rates by period. The browser marks the period that is running today, in Romanian time. */
export const RatesTable: React.FC<Pick<Rates, 'periods' | 'rows'>> = ({ periods, rows }) => {
  const today = useNow()?.ymd
  const at = today ? periods.findIndex((p) => p.from <= today && today <= p.to) : -1
  const over = !!today && periods.every((p) => p.to < today)
  const label = (i: number) => (
    <>
      {range(periods[i]!)}
      {i === at && <strong className="rates-now"> {t.now}</strong>}
    </>
  )
  return (
    <div>
      {over && <p className="rates-over">{t.ratesOver}</p>}
      <table>
        <thead>
          <tr>
            <th scope="col">{t.room}</th>
            {periods.map((p, i) => (
              <th data-now={i === at || undefined} key={p.from} scope="col">
                {label(i)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <th scope="row">{r.name}</th>
              {r.prices.map((price, i) => (
                <td data-now={i === at || undefined} key={periods[i]!.from}>
                  <span aria-hidden="true" className="rates-label">
                    {label(i)}
                  </span>
                  <span>{price} lei</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
