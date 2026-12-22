'use client'
import React from 'react'
import { OFFICES, type Office } from '../facts'
import { addDays, DAYS, isHoliday, weekday, type Now } from '../lib/dates'
import { useNow } from '../lib/useNow'

const min = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** "Open now" on Romanian time. Holiday hours are not published, so on those days it says to call. */
const status = (o: Office, now: Now): { open: boolean; text: string } => {
  if (isHoliday(now.ymd))
    return { open: false, text: 'Azi e sărbătoare legală: sună înainte să vii' }
  const today = o.week[weekday(now.ymd)]!
  const at = today.find(([a, b]) => now.minutes >= min(a) && now.minutes < min(b))
  if (at) return { open: true, text: `Deschis acum, până la ${at[1]}` }
  const later = today.find(([a]) => now.minutes < min(a))
  if (later) return { open: false, text: `Închis acum, deschide azi la ${later[0]}` }
  for (let i = 1; i < 14; i++) {
    const d = addDays(now.ymd, i)
    const h = o.week[weekday(d)]![0]
    if (h && !isHoliday(d))
      return {
        open: false,
        text: `Închis acum, deschide ${i === 1 ? 'mâine' : DAYS[weekday(d)]} la ${h[0]}`,
      }
  }
  return { open: false, text: 'Închis acum' }
}

/** Joins neighbouring days that have the same hours. */
const rows = (week: Office['week']) => {
  const out: { from: number; to: number; hours: string }[] = []
  week.forEach((d, i) => {
    const hours = d.map(([a, b]) => `${a}–${b}`).join(', ') || 'închis'
    const last = out.at(-1)
    if (last?.hours === hours) last.to = i
    else out.push({ from: i, to: i, hours })
  })
  return out
}

export function Offices() {
  const now = useNow()
  return (
    <div className="offices">
      {OFFICES.map((o) => {
        const s = now && status(o, now)
        return (
          <section className="office" id={o.id} key={o.id}>
            <h3>{o.name}</h3>
            <p className="soft">{o.sells}</p>
            <p className="status" data-open={s?.open || undefined}>
              {s ? s.text : '\u00a0'}
            </p>
            <dl className="hours">
              {rows(o.week).map((r) => (
                <div key={r.from}>
                  <dt>
                    {DAYS[r.from]}
                    {r.to > r.from && ` – ${DAYS[r.to]}`}
                  </dt>
                  <dd>{r.hours}</dd>
                </div>
              ))}
            </dl>
            <p>
              {o.address}
              <br />
              <a href={o.phone!.href}>{o.phone!.label}</a>
            </p>
          </section>
        )
      })}
    </div>
  )
}
