'use client'
import { useState } from 'react'

import type { Group, Row } from '@/site/concerts'
import { atTime, t } from '@/site/strings'
import type { Lang } from '@/site/routes'
import { isPast } from '@/site/time'

import { Card } from './Card'
import { useNow } from './useNow'

const GROUPS = ['all', 'simfonic', 'cameral', 'coral', 'educativ'] as const

function ConcertCard({ r, lang, level }: { r: Row; lang: Lang; level: 3 | 4 }) {
  const s = t(lang)
  return (
    <Card href={r.href} title={r.title} level={level} struck={r.cancelled} badge={r.cancelled ? s.cancelled : undefined}
      meta={`${r.when}, ${atTime(lang, r.time)}`}>
      {r.works && <p>{r.works.replace(/(\p{Lu}\p{Ll}?\.) (?=\p{Lu})/gu, '$1\u00a0')}</p>}
      {r.people && <p className="quiet">{r.people}</p>}
      <p className="card-foot">{r.hall}<br />{r.type}{r.note ? `, ${r.note}` : ''}</p>
    </Card>
  )
}

/** Concert cards, by month or (with `limit`) as one short list. `mode` keeps the ones ahead, or the ones already played (latest first). */
export function Programme({ rows, lang, builtAt, mode, filters, limit, headingLevel = 3 }: {
  rows: Row[]; lang: Lang; builtAt: number; mode: 'upcoming' | 'past'; filters?: boolean; limit?: number; headingLevel?: 2 | 3
}) {
  const s = t(lang)
  const now = useNow(builtAt)
  const [group, setGroup] = useState<'all' | Group>('all')
  const inTime = rows.filter((r) => isPast(r.iso, now) === (mode === 'past'))
  if (mode === 'past') inTime.reverse()
  if (!inTime.length) return <p className="quiet">{s.noneUpcoming}</p>
  if (limit) return <ol className="cards">{inTime.slice(0, limit).map((r) => <ConcertCard key={r.id} r={r} lang={lang} level={3} />)}</ol>
  const shown = inTime.filter((r) => group === 'all' || r.group === group)
  const months = [...new Set(shown.map((r) => r.month))]
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <div>
      {filters && (
        <div className="filters" role="group" aria-label={s.filter}>
          {GROUPS.filter((g) => g === 'all' || inTime.some((r) => r.group === g)).map((g) => (
            <button key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>{s.groups[g]}</button>
          ))}
        </div>
      )}
      <div aria-live={filters ? 'polite' : undefined}>
        {!shown.length && <p className="quiet">{s.noneInGroup}</p>}
        {months.map((m) => (
          <section key={m} className="month">
            <H className="month-name">{shown.find((r) => r.month === m)!.monthLabel}</H>
            <ol className="cards">
              {shown.filter((r) => r.month === m).map((r) => <ConcertCard key={r.id} r={r} lang={lang} level={headingLevel === 2 ? 3 : 4} />)}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}
