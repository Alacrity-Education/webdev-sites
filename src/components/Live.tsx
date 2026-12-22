'use client'

import { openStatus, seasonOn, type Season } from '@/lib/dates'
import { T, formatDate, type Lang } from '@/lib/i18n'
import { useNow } from '@/lib/useNow'

/** Open or closed at this moment, in Romanian time. Without scripts nothing is claimed. */
export const OpenNow = ({ seasons, lang, fallback }: { seasons: Season[]; lang: Lang; fallback: string }) => {
  const now = useNow()
  if (!now) return <p className="open-now">{fallback}</p>
  const { open, text } = openStatus(now, seasons, lang)
  return <p className={`open-now${open ? ' is-open' : ''}`}><strong>{text[0]}</strong>{text[1] && <span>{text[1]}</span>}</p>
}

/** The four seasons, with the current one marked. */
export const Seasons = ({ seasons, lang }: { seasons: Season[]; lang: Lang }) => {
  const now = useNow()
  const t = T[lang]
  const current = now && seasonOn(now.ymd, seasons)
  return (
    <table className="hours">
      <thead><tr><th scope="col">{t.dates}</th><th scope="col">{t.weekdays}</th><th scope="col">{t.weekend}</th></tr></thead>
      <tbody>
        {seasons.map((s) => (
          <tr key={s.label.hu} data-current={s === current || undefined}>
            <th scope="row">{s.label[lang]}{s === current && <span className="tag">{t.now}</span>}</th>
            <td>{s.weekdays?.join('–')}</td>
            <td>{s.weekend?.join('–') ?? <em>{t.noWeekend}</em>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Not yet open, on view or over: known only in the browser, because the page is built once. */
export const Status = ({ start, end, lang }: { start: string; end: string; lang: Lang }) => {
  const now = useNow()
  if (!now) return null
  const { ymd } = now
  const t = T[lang]
  const text = ymd > end ? t.ended : ymd < start ? t.soon(formatDate(start, lang)) : t.onView(formatDate(end, lang))
  return <p className="tag" data-over={ymd > end || undefined}>{text}</p>
}
