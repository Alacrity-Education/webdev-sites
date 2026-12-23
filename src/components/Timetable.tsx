'use client'
import { DAY_KEYS, DAY_NAMES, type Route } from '@content/routes'
import { nextOf, todayOf } from '@/site/today'
import { useNow } from '@/site/useNow'

/** The published tables of one route, one for each kind of day, with the same lines and empty cells. */
export function Timetables({ route: r }: { route: Route }) {
  const today = todayOf(useNow())
  return (
    <div className="days">
      {DAY_KEYS.map((day) => {
        const rows = r.days[day]
        const isToday = today?.day === day
        const next = rows && r.towns.map((_, i) => nextOf(rows.map((x) => x[i]!), today, day, r.school))
        return (
          <section key={day}>
            <h2>{DAY_NAMES[day]} {isToday && <span className="now">{today.holiday ? 'azi, sărbătoare legală: sunați' : 'azi'}</span>}</h2>
            {rows ? (
              <table className="tt">
                <caption className="sr">{r.name}, {DAY_NAMES[day].toLowerCase()}</caption>
                <thead><tr>{r.towns.map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
                <tbody>
                  {rows.map((row, n) => (
                    <tr key={n}>
                      {row.map((t, i) => (
                        <td key={i}>{t ? <span data-next={t === next![i] || undefined}>{t}{t === next![i] && <span className="sr"> (următoarea)</span>}</span> : <span className="blank" aria-label="fără oră">–</span>}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p className="none">Orar nepublicat. Întrebați la telefon.</p>}
          </section>
        )
      })}
    </div>
  )
}
