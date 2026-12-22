'use client'

import type { Season } from '@/site/data'
import { DAYS, formatDate, isHoliday, weekday } from '@/site/dates'
import { useNow } from '@/site/useNow'

const range = (h: [string, string]) => h.join('\u2060–\u2060')

/**
 * Ce se poate spune sigur despre ziua de azi. Muzeul nu publică programul de
 * sărbători (24 decembrie – 2 ianuarie și zilele libere legale) și trece aprilie
 * și octombrie în ambele sezoane, așa că în acele zile textul trimite la telefon,
 * iar „deschis acum” nu apare deloc.
 */
export function Today({ summer, winter }: { summer: Season; winter: Season }) {
  const now = useNow()
  const both = `${range(summer.hours)} vara, ${range(winter.hours)} iarna`
  if (!now) return <p className="today">Marți–duminică: {both}.</p>
  const day = DAYS[weekday(now.ymd)]
  const md = now.ymd.slice(5)
  const month = Number(md.slice(0, 2))
  const date = formatDate(now.ymd).replace(/ \d{4}$/, '')
  if (isHoliday(now.ymd) || md >= '12-24' || md <= '01-02')
    return <p className="today"><strong>Azi, {date}: sunați înainte de vizită.</strong> Programul de sărbători nu este publicat.</p>
  if (day === 'luni') return <p className="today"><strong>Azi, luni: sunați înainte de vizită.</strong> Programul afișat este de marți până duminică: {both}.</p>
  if (month === 4 || month === 10)
    return <p className="today"><strong>Azi, {day}, este zi de vizitare.</strong> Program: {both}.</p>
  const s = month > 4 && month < 10 ? summer : winter
  return <p className="today"><strong>Azi, {day}: {range(s.hours)}.</strong> Ultima intrare la {s.last}.</p>
}
