'use client'

import { useState } from 'react'

import { openStatus, type Hours } from '@/site/dates'
import { t } from '@/site/strings'
import type { Lang } from '@/site/types'
import { useNow } from '@/site/useNow'

/** Visitor Centre, as published: Tuesday to Sunday 09:00–17:00, closed on Monday. No holiday hours are published. */
const DAY: [string, string] = ['09:00', '17:00']
const CENTRE: Hours = { week: [null, DAY, DAY, DAY, DAY, DAY, DAY], special: { periods: [] } }
const noHolidays = { ro: 'Programul de sărbători nu este publicat; sunați înainte.', en: 'Holiday hours are not published; please call first.' }
const plan = { ro: 'După programul obișnuit:', en: 'By the usual hours:' }

export function OpenNow({ lang }: { lang: Lang }) {
  const now = useNow()
  if (!now) return <p className="open-now">{'\u00a0'}</p>
  // From 20 December to 7 January the usual timetable may not apply.
  const md = now.ymd.slice(5)
  if (md >= '12-20' || md <= '01-07') return <p className="open-now">{noHolidays[lang]}</p>
  const s = openStatus(now, CENTRE, lang)
  return (
    <p className="open-now" data-open={s.open || undefined}>
      {plan[lang]} <strong>{s.label.toLowerCase()}</strong>, {s.detail}
    </p>
  )
}

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export function PlantTable({ rows, lang }: { rows: [string, string, string][]; lang: Lang }) {
  const s = t(lang)
  const [q, setQ] = useState('')
  const hit = rows.filter((r) => plain(r.join(' ')).includes(plain(q.trim())))
  return (
    <div className="plants">
      <label>
        {s.find}
        <input onChange={(e) => setQ(e.target.value)} type="search" value={q} />
      </label>
      <p aria-live="polite" className="note">{hit.length ? `${hit.length} ${s.found}` : s.none}</p>
      <table>
        <thead><tr><th scope="col">{s.sci}</th><th scope="col">{s.pop}</th><th scope="col">{s.cat}</th></tr></thead>
        <tbody>
          {hit.map((r) => (
            <tr key={r[0]}>
              <th scope="row"><i lang="la">{r[0]}</i></th>
              <td data-label={s.pop} lang="ro">{r[1]}</td>
              <td data-label={s.cat}>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
