'use client'
import type { Row } from '@/site/concerts'
import { EVENTBOOK, type Lang } from '@/site/routes'
import { atTime, t } from '@/site/strings'
import { isPast } from '@/site/time'

import { useNow } from './useNow'

export function NextConcert({ rows, lang, builtAt }: { rows: Row[]; lang: Lang; builtAt: number }) {
  const s = t(lang)
  const now = useNow(builtAt)
  const r = rows.find((x) => !x.cancelled && !isPast(x.iso, now))
  if (!r) return <p className="next-none">{s.noneUpcoming}</p>
  const month = r.monthName
  return (
    <div className="next">
      <p className="next-label">{s.next}</p>
      <p className="next-date">
        <span className="next-day">{r.day}</span>
        <span className="next-when">
          <span>{month}</span>
          <span>{r.weekday}</span>
          <span>{atTime(lang, r.time)}</span>
        </span>
      </p>
      <h2 className="next-title"><a href={r.href}>{r.title}</a></h2>
      <p className="next-hall">{r.hall}{r.priceLei && ` · ${r.priceLei} ${s.lei}`}</p>
      <p className="actions">
        <a className="btn btn-gold" href={EVENTBOOK} rel="noopener">{r.onSale ? s.ticketsOnline : s.ticketsCheck}<span className="sr"> {s.opensEventbook}</span></a>
        <a className="btn btn-line" href={r.href}>{s.details}</a>
      </p>
    </div>
  )
}
