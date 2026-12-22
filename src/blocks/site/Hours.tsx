'use client'
import React from 'react'

import { type Hours, openStatus } from '@/components/site/dates'
import { type Common, nb, Section } from '@/components/site/ui'
import { useNow } from '@/components/site/useNow'

const daily = (from: string, to: string): Hours['week'] => Array.from({ length: 7 }, () => [from, to])

/** `ask`: days for which the usual hours are not confirmed, so the visitor is asked to phone. */
type Line = { name: string; hours: string; note: string; week?: Hours; ask?: [string, string][] }
const HOLIDAYS: [string, string][] = [
  ['2026-12-24', '2026-12-27'],
  ['2026-12-30', '2027-01-02'],
]
const LINES: Line[] = [
  { name: 'Recepție', hours: 'Non-stop', note: 'cazare de la 14:00, plecare până la 11:30' },
  {
    name: 'Piscine',
    hours: '08:00–23:00',
    note: 'acoperită și exterioară; pe 31 decembrie 2026, 08:00–18:00',
    week: {
      week: daily('08:00', '23:00'),
      // Hours printed in the Christmas and New Year offers.
      special: {
        periods: [
          { from: '2026-12-24', to: '2026-12-27', hours: ['08:00', '23:00'] },
          { from: '2026-12-30', to: '2026-12-30', hours: ['08:00', '23:00'] },
          { from: '2026-12-31', to: '2026-12-31', hours: ['08:00', '18:00'] },
          { from: '2027-01-01', to: '2027-01-02', hours: ['08:00', '23:00'] },
        ],
      },
    },
  },
  {
    name: 'Saune',
    hours: '10:00–22:00',
    note: 'umedă și uscată; în 2026 au fost închise vara, 1 iunie – 14 septembrie',
    week: { week: daily('10:00', '22:00'), special: { periods: [] } },
    ask: [...HOLIDAYS, ['2027-06-01', '2027-09-14']],
  },
  {
    name: 'Restaurant și terase',
    hours: '07:30–24:00',
    note: 'ultima comandă la 23:30; micul dejun, 07:30–10:30',
    week: { week: daily('07:30', '24:00'), special: { periods: [] } },
    ask: HOLIDAYS,
  },
]

/** The published daily hours, with what they mean right now in Romania. */
export const HoursBlock: React.FC<Common & { only?: string[] }> = ({ only, ...rest }) => {
  const now = useNow()
  const status = (l: Line): { open: boolean; text: string } | null => {
    if (!now) return null
    if (!l.week) return { open: true, text: 'Deschis acum' }
    if (l.ask?.some(([a, b]) => a <= now.ymd && now.ymd <= b))
      return { open: false, text: 'Azi programul poate fi altul: sunați înainte' }
    const s = openStatus(now, l.week)
    return { open: s.open, text: [s.label, s.detail].filter(Boolean).join(', ') }
  }
  return (
    <Section {...rest}>
      <dl className="hours">
        {LINES.filter((l) => !only || only.includes(l.name)).map((l) => {
          const s = status(l)
          return (
            <div key={l.name}>
              <dt>{l.name}</dt>
              <dd className="hours__time">{nb(l.hours)}</dd>
              <dd className="small">{nb(l.note)}</dd>
              <dd className={s?.open ? 'hours__now hours__now--open' : 'hours__now'}>{s ? nb(s.text) : '\u00a0'}</dd>
            </div>
          )
        })}
      </dl>
    </Section>
  )
}
