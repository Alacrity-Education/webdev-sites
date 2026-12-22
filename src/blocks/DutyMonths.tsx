'use client'
import React from 'react'
import { A, joined } from '@/components/Md'
import type { Bar } from '@/types'
import { monthName } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

const name = (m: string) => `${monthName(`${m}-01`)} ${m.slice(0, 4)}`

/** The current month first, then the coming ones, then the past ones. Decided in the browser. */
export const DutyMonths: React.FC<Bar['duty']> = ({ months, archive }) => {
  const now = useNow()?.ymd.slice(0, 7)
  const past = (m: string) => !!now && m < now
  const sorted = [...months].sort((a, b) => Number(past(a.month)) - Number(past(b.month)) || a.month.localeCompare(b.month))
  return (
    <>
      {now && !months.some((m) => m.month === now) && (
        <p className="note">
          Listele pentru {name(now)} nu au fost încă adăugate aici. Vezi <A href={archive}>pagina Oficii de pe site-ul oficial</A>.
        </p>
      )}
      <div className="months">
        {sorted.map((m) => (
          <section aria-labelledby={`luna-${m.month}`} key={m.month}>
            <h3 id={`luna-${m.month}`}>
              {name(m.month).replace(/^./, (c) => c.toUpperCase())}
              {m.month === now && <span className="tag">luna curentă</span>}
              {past(m.month) && <span className="tag tag-past">lună încheiată</span>}
            </h3>
            <ul>
              {m.lists.map((l) => (
                <li key={l.title}>
                  {l.href ? <A href={l.href}>{joined(l.title)}</A> : l.title}
                  {l.meta && <span>{l.meta}</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
