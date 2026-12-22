'use client'

/* The pages are built once and read for months, so everything that depends on today's date is worked
   out here, in the browser, in Romanian time. */
import React from 'react'

import { DAYS, dayOn, openStatus, span, weekday, type Hours } from '@/lib/dates'
import { T, formatDay, type Lang } from '@/lib/i18n'
import { useNow } from '@/lib/useNow'

type Props = { hours: Hours; lang: Lang }

/** Until the browser knows the date, the ordinary hours, with a link to the holiday hours and the
 *  Thursday and Friday note in the section #program of the same page. */
export const OpenNow = ({ hours, lang }: Props) => {
  const now = useNow()
  const s = now && openStatus(now, hours, lang)
  return (
    <p className="open-now" data-open={s?.open || undefined}>
      <span aria-hidden="true" className="dot" />
      {s ? <span><strong>{s.label}</strong>{s.detail && `, ${s.detail}`}</span> : <span>{T[lang].ordinary}: {span(hours.week[0]!, lang)}. <a href="#program">{T[lang].seeHours}</a></span>}
    </p>
  )
}

/** Announced holiday hours. The whole box disappears after the last day. */
export const Holidays = ({ hours, lang, title, note }: Props & { title: string; note: React.ReactNode }) => {
  const now = useNow()
  if (now && now.ymd > hours.special.at(-1)!.date) return null
  return (
    <div className="hours-box holiday">
      <h3>{title}</h3>
      <table>
        <thead className="sr"><tr><th scope="col">{T[lang].day}</th><th scope="col">{T[lang].time}</th></tr></thead>
        <tbody>
          {hours.special.map((d) => (
            <tr key={d.date} data-today={now?.ymd === d.date || undefined} data-closed={!d.hours || undefined}>
              <th scope="row">
                {formatDay(d.date, lang)} <span>{DAYS[lang][weekday(d.date)]}</span>
                {now?.ymd === d.date && <em>{T[lang].today}</em>}
              </th>
              <td>{span(d.hours, lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{note}</p>
    </div>
  )
}

export const Week = ({ hours, lang, title, note }: Props & { title: string; note: React.ReactNode }) => {
  const now = useNow()
  const row = now && weekday(now.ymd)
  const today = now && dayOn(now.ymd, hours)
  const t = T[lang]
  return (
    <div className="hours-box">
      <h3>{title}</h3>
      <table>
        <thead className="sr"><tr><th scope="col">{t.day}</th><th scope="col">{t.time}</th></tr></thead>
        <tbody>
          {hours.week.map((h, i) => (
            <tr key={i} data-today={(row === i && today?.kind === 'usual') || undefined} data-closed={!h || undefined}>
              <th scope="row">
                {DAYS[lang][i]}
                {row === i && today && (
                  <em>{today.kind === 'usual' ? t.today : today.kind === 'holiday' ? t.todayHoliday : `${t.todaySpecial} ${span(today.hours, lang)}`}</em>
                )}
              </th>
              <td>{span(h, lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{note}</p>
    </div>
  )
}

/** Events still to come; each one goes away the day after, and `none` is shown when the list is empty. */
export const Upcoming = ({ items, none }: { items: { date: string; node: React.ReactNode }[]; none: React.ReactNode }) => {
  const now = useNow()
  const left = items.filter((i) => !now || i.date >= now.ymd)
  return left.length ? <ul className="events">{left.map((i) => <li key={i.date}>{i.node}</li>)}</ul> : <p className="intro">{none}</p>
}
