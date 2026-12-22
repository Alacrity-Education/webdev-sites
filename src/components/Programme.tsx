'use client'
import { useState } from 'react'

import type { Group, Row } from '@/site/concerts'
import type { Lang } from '@/site/routes'
import { atTime, t } from '@/site/strings'
import { isPast } from '@/site/time'

import { Card } from './Card'
import { Banner } from './Img'
import { useNow } from './useNow'

const GROUPS = ['all', 'simfonic', 'cameral', 'coral'] as const

const ConcertCard = ({ r, lang, level, past }: { r: Row; lang: Lang; level: 3 | 4; past?: boolean }) => (
  <Card href={r.href} external={r.external ? t(lang).external : undefined} title={r.title} level={level}
    meta={past ? r.dateLabel : `${r.when}, ${atTime(lang, r.time!)}`}
    image={<Banner name={r.banner} alt="" sizes="(min-width: 1000px) 26rem, (min-width: 640px) 50vw, 100vw" />}>
    {r.people && <p>{r.people}</p>}
    {r.works && <p className="quiet">{r.works}</p>}
  </Card>
)

/** Concert cards, by month or (with `limit`) as one short list. `mode` keeps the ones ahead, or the ones already played (latest first). */
export function Programme({ rows, lang, builtAt, mode, skip = 0, limit }: {
  rows: Row[]; lang: Lang; builtAt: number; mode: 'upcoming' | 'past'; skip?: number; limit?: number
}) {
  const s = t(lang)
  const now = useNow(builtAt)
  const [group, setGroup] = useState<'all' | Group>('all')
  const inTime = rows.filter((r) => isPast(r.iso, now) === (mode === 'past')).slice(mode === 'upcoming' ? skip : 0)
  if (mode === 'past') return <ol className="cards">{inTime.reverse().slice(0, limit).map((r) => <ConcertCard key={r.id} r={r} lang={lang} level={3} past />)}</ol>
  if (!inTime.length) return <p className="quiet">{s.noneUpcoming}</p>
  if (limit) return <ol className="cards">{inTime.slice(0, limit).map((r) => <ConcertCard key={r.id} r={r} lang={lang} level={3} />)}</ol>
  const shown = inTime.filter((r) => group === 'all' || r.group === group)
  const months = [...new Set(shown.map((r) => r.month))]
  return (
    <div>
      <div className="filters" role="group" aria-label={s.filter}>
        {GROUPS.filter((g) => g === 'all' || inTime.some((r) => r.group === g)).map((g) => (
          <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>{s.groups[g]}</button>
        ))}
      </div>
      <div aria-live="polite">
        {!shown.length && <p className="quiet">{s.noneInGroup}</p>}
        {months.map((m) => (
          <section key={m} className="month">
            <h2 className="month-name">{shown.find((r) => r.month === m)!.monthLabel}</h2>
            <ol className="cards">{shown.filter((r) => r.month === m).map((r) => <ConcertCard key={r.id} r={r} lang={lang} level={3} />)}</ol>
          </section>
        ))}
      </div>
    </div>
  )
}
