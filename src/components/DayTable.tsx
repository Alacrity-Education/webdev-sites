import { FILE_DATE, run, type Day, type Line } from '@content/timetable'
import { minutes } from '@/site/today'
import { Phones } from './Bits'

/** One line: a table with the two times of each entry. `now` (minutes) marks the next printed time. */
function LineTable({ line, now }: { line: Line; now: number | null }) {
  const runs = line.runs.map(run)
  const times = runs.flatMap((r) => [r.first, r.second]).filter(Boolean)
  const next = now === null ? undefined : times.filter((t) => minutes(t) >= now).sort((a, b) => minutes(a) - minutes(b))[0]
  let marked = false
  const cell = (t: string) => {
    const mark = !marked && !!t && t === next
    if (mark) marked = true
    return mark ? <mark>{t}<span className="sr"> (următoarea oră din program)</span></mark> : t || <span className="none">-<span className="sr"> fără oră în original</span></span>
  }
  return (
    <table className="line">
      <caption>
        <span className="code">{line.code}</span>
        <span className="ends">{line.ends[0]}{' – '}<span>{line.ends[1]}</span></span>
      </caption>
      <thead className="sr"><tr><th scope="col">Prima oră</th><th scope="col">A doua oră</th><th scope="col">Mențiune</th></tr></thead>
      <tbody>
        {runs.map((r, i) => (
          <tr key={i}><td>{cell(r.first)}</td><td>{cell(r.second)}</td><td className="das">{r.das && 'DAS'}</td></tr>
        ))}
      </tbody>
    </table>
  )
}

export function DayTable({ day, now = null }: { day: Day; now?: number | null }) {
  return <div className="lines" data-n={day.lines.length}>{day.lines.map((l, i) => <LineTable key={i} line={l} now={now} />)}</div>
}

export const Source = ({ day }: { day: Day }) => (
  <p className="small source">
    Scris după <a href={day.image}>imaginea cu programul „{day.label}” de pe libertrans.ro</a>, fișier din {FILE_DATE}.
    Imaginea nu are dată de valabilitate: confirmați ora la dispecerat, <Phones />.
  </p>
)
