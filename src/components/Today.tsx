'use client'

import { DAYS, isHoliday, weekday } from '@/site/dates'
import { useNow } from '@/site/useNow'

import { range } from './Parts'

/**
 * Ce se poate spune sigur despre ziua de azi. Muzeul nu publică datele la care
 * trece de la programul de vară la cel de iarnă și nici programul de sărbători,
 * așa că aici nu apare „deschis acum”.
 */
export function Today({ summer, winter }: { summer: [string, string]; winter: [string, string] }) {
  const now = useNow()
  const hours = `vara ${range(summer)}, iarna ${range(winter)}`
  if (!now) return <p className="today">Marți–duminică: {hours}. Luni închis.</p>
  const day = weekday(now.ymd)
  if (day === 0) return <p className="today"><strong>Astăzi, luni, muzeele sunt închise.</strong> Marți–duminică: {hours}.</p>
  if (isHoliday(now.ymd))
    return <p className="today"><strong>Astăzi este sărbătoare legală.</strong> Sunați înainte de vizită. Program obișnuit: {hours}.</p>
  return <p className="today"><strong>Astăzi, {DAYS[day]}, este zi de vizitare:</strong> {hours}.</p>
}
