'use client'
import React from 'react'
import { openStatus, seasonOn, type Hours } from './dates'
import { useNow } from './useNow'

/** Open or closed now, in Romanian time. Without scripts it prints the plain rule. */
export const OpenNow: React.FC<{ hours: Hours; fallback: string }> = ({ hours, fallback }) => {
  const now = useNow()
  if (!now) return <p className="open-now"><span>{fallback}</span></p>
  const s = openStatus(now, hours)
  return (
    <p className={`open-now${s.open ? ' is-open' : ''}`}>
      <span>
        <strong>{s.label}</strong>
        {s.detail && `, ${s.detail}`}
      </span>
    </p>
  )
}

/** Both seasons, with the current one marked in the browser. */
export const Seasons: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const current = now && seasonOn(now.ymd, hours).label
  return (
    <dl className="seasons">
      {hours.seasons.map((s) => {
        const open = s.week.find(Boolean)!
        return (
          <div key={s.label} data-current={s.label === current || undefined}>
            <dt>
              {s.label}
              {s.label === current && <span> (acum)</span>}
            </dt>
            <dd>
              {open[0]}–{open[1]}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

/** The event is over: known only in the browser, because the page is built once. */
export const Past: React.FC<{ until: string }> = ({ until }) => {
  const now = useNow()
  return now && until < now.ymd ? <p className="past">Eveniment încheiat</p> : null
}
