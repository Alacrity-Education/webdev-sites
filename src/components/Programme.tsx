'use client'
import { useState } from 'react'

import type { Group, Row } from '@/site/concerts'
import { atTime, t } from '@/site/strings'
import type { Lang } from '@/site/routes'
import { isPast } from '@/site/time'

import { useNow } from './useNow'

const GROUPS = ['all', 'simfonic', 'cameral', 'coral', 'educativ'] as const

export function ConcertRow({ r, lang }: { r: Row; lang: Lang }) {
  const s = t(lang)
  return (
    <li className="row" data-group={r.group} data-cancelled={r.cancelled || undefined}>
      <p className="row-date">
        <span className="row-day">{r.day}</span>
        <span className="row-week">{r.weekday}</span>
        <span className="sr">{r.dateLabel}</span>
      </p>
      <div className="row-main">
        <h3><a href={r.href}>{r.title}</a></h3>
        {r.works && <p className="row-works">{r.works.replace(/(\p{Lu}\p{Ll}?\.) (?=\p{Lu})/gu, "$1\u00a0")}</p>}
        {r.people && <p className="row-people">{r.people}</p>}
      </div>
      <p className="row-meta">
        {r.cancelled ? <strong className="tag-cancelled">{s.cancelled}</strong> : <strong>{atTime(lang, r.time)}</strong>}
        <span>{r.hall}</span>
        <span className="row-type">{r.type}{r.note ? ` · ${r.note}` : ''}</span>
      </p>
    </li>
  )
}

/** Concert rows by month. `mode` keeps the ones ahead, or the ones already played (latest first). */
export function Programme({ rows, lang, builtAt, mode, filters, limit, headingLevel = 3 }: {
  rows: Row[]; lang: Lang; builtAt: number; mode: 'upcoming' | 'past'; filters?: boolean; limit?: number; headingLevel?: 2 | 3
}) {
  const s = t(lang)
  const now = useNow(builtAt)
  const [group, setGroup] = useState<'all' | Group>('all')
  const inTime = rows.filter((r) => isPast(r.iso, now) === (mode === 'past'))
  if (mode === 'past') inTime.reverse()
  const shown = inTime.filter((r) => group === 'all' || r.group === group).slice(0, limit)
  const months = [...new Set(shown.map((r) => r.month))]
  const H = headingLevel === 2 ? 'h2' : 'h3'
  if (!inTime.length) return <p className="empty">{s.noneUpcoming}</p>
  return (
    <div>
      {filters && (
        <div className="filters" role="group" aria-label={s.filter}>
          {GROUPS.filter((g) => g === 'all' || inTime.some((r) => r.group === g)).map((g) => (
            <button key={g} data-group={g} aria-pressed={group === g} onClick={() => setGroup(g)}>{s.groups[g]}</button>
          ))}
        </div>
      )}
      <div aria-live={filters ? 'polite' : undefined}>
        {!shown.length && <p className="empty">{s.noneInGroup}</p>}
        {months.map((m) => (
          <section key={m} className="month">
            <H className="month-name">{shown.find((r) => r.month === m)!.monthLabel}</H>
            <ol className="rows">
              {shown.filter((r) => r.month === m).map((r) => <ConcertRow key={r.id} r={r} lang={lang} />)}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}
