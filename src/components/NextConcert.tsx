'use client'
import type { Row } from '@/site/concerts'
import { OFFICIAL, type Lang } from '@/site/routes'
import { atTime, t } from '@/site/strings'
import { isPast } from '@/site/time'

import { Banner } from './Img'
import { Duo } from './Parts'
import { useNow } from './useNow'

/** The next concert, large, with its picture. */
export function NextConcert({ rows, lang, builtAt }: { rows: Row[]; lang: Lang; builtAt: number }) {
  const s = t(lang)
  const now = useNow(builtAt)
  const r = rows.find((x) => !isPast(x.iso, now))
  if (!r) {
    return (
      <>
        <h2>{s.next}</h2>
        <p>{s.noneUpcoming}</p>
        <p className="actions"><a className="btn" href={`${OFFICIAL}/evenimente/`} rel="noopener">{s.official}</a></p>
      </>
    )
  }
  return (
    <Duo image={<Banner name={r.banner} alt="" eager sizes="(min-width: 900px) 40rem, 100vw" />}>
      <h2 className="kicker">{s.next}</h2>
      <h3 className="next-title"><a href={r.href}>{r.title}</a></h3>
      <p className="when"><strong>{r.dateLabel}, {atTime(lang, r.time!)}</strong><br />{s.hall}</p>
      <p>{r.people}</p>
      <p className="quiet">{r.works}</p>
      <p className="actions">
        <a className="btn" href={r.tickets} rel="noopener">{s.buy}<span className="sr"> {s.onBilete}</span></a>
        <a className="btn btn-second" href={r.href}>{s.details}<span className="sr">: {r.title}</span></a>
      </p>
    </Duo>
  )
}
