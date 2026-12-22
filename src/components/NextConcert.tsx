'use client'
import type { Row } from '@/site/concerts'
import { EVENTBOOK, OFFICIAL, type Lang } from '@/site/routes'
import { atTime, t } from '@/site/strings'
import { isPast } from '@/site/time'

import { MonthGrid } from './MonthGrid'
import { useNow } from './useNow'

/** The next concert, with the calendar of its month beside it. */
export function NextConcert({ rows, lang, builtAt }: { rows: Row[]; lang: Lang; builtAt: number }) {
  const s = t(lang)
  const now = useNow(builtAt)
  const r = rows.find((x) => !x.cancelled && !isPast(x.iso, now))
  if (!r) {
    return (
      <div className="next-text">
        <h2>{s.next}</h2>
        <p>{s.noneUpcoming}</p>
        <p className="actions"><a className="btn" href={`${OFFICIAL}/main/getConcerts`} rel="noopener">{s.official}</a></p>
      </div>
    )
  }
  return (
    <div className="next-grid">
      <div className="next">
        {r.poster && <img src={r.poster} width={707} height={1000} alt="" />}
        <div className="next-text">
          <h2>{s.next}</h2>
          <h3><a href={r.href}>{r.title}</a></h3>
          <p><strong>{r.dateLabel}, {atTime(lang, r.time)}</strong></p>
          <p>{r.hall}{r.priceLei && `, ${r.priceLei} ${s.lei}`}</p>
          <p className="actions">
            <a className="btn" href={EVENTBOOK} rel="noopener">{r.onSale ? s.ticketsOnline : s.ticketsCheck}<span className="sr"> {s.opensEventbook}</span></a>
            <a className="btn btn-second" href={r.href}>{s.details}</a>
          </p>
        </div>
      </div>
      <MonthGrid month={r.month} rows={rows} lang={lang} />
    </div>
  )
}
