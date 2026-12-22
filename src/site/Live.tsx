'use client'
import React from 'react'
import { formatRange } from './dates'
import { openStatus, seasonOn, SEASONS, short } from './hours'
import { useNow } from './useNow'

/** Open or closed at this moment, in Romanian time. The plain hours are the text without JavaScript. */
export const OpenNow = () => {
  const now = useNow()
  const s = now && openStatus(now)
  return (
    <p className="open-now" data-open={s?.open ?? undefined}>
      {s ? s.text : 'Miercuri–duminică'}
    </p>
  )
}

export const Seasons = () => {
  const now = useNow()
  const current = now && seasonOn(now.ymd)?.id
  return (
    <dl className="pairs seasons">
      {SEASONS.map((s) => (
        <div key={s.id} data-now={current === s.id || undefined}>
          <dt>
            {s.label}
            {current === s.id && <span className="tag">acum</span>}
          </dt>
          <dd>{`${short(s.hours[0])}–${s.hours[1]}`}</dd>
        </div>
      ))}
    </dl>
  )
}

/** "Încheiat", "Urmează" or the open-exhibition note, worked out when the page is read. */
export const EventState = ({ start, end, current }: { start: string; end?: string; current?: boolean }) => {
  const now = useNow()
  if (!now) return null
  const text =
    now.ymd < start
      ? 'Urmează'
      : current
        ? 'Deschisă; data închiderii nu este publicată'
        : now.ymd > (end ?? start)
          ? 'Încheiat'
          : 'În desfășurare'
  return <span className="tag">{text}</span>
}

export const EventDate = ({ start, end }: { start: string; end?: string }) => (
  <time dateTime={start}>{formatRange(start, end)}</time>
)
