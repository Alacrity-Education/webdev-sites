import { FILE_DATE, run, type Day, type Line } from '@content/timetable'

import { Phones } from './Bits'

const cell = (t: string) => t || <span className="none">-<span className="sr"> fără oră</span></span>

/** One line: a table with the two times of each entry. */
const LineTable = ({ line }: { line: Line }) => (
  <table className="line">
    <caption>
      <span className="code">{line.code}</span>
      <span className="ends">{line.ends[0]}{' – '}<span>{line.ends[1]}</span></span>
    </caption>
    <thead className="sr"><tr><th scope="col">Prima oră</th><th scope="col">A doua oră</th><th scope="col">Mențiune</th></tr></thead>
    <tbody>
      {line.runs.map(run).map((r, i) => (
        <tr key={i}><td>{cell(r.first)}</td><td>{cell(r.second)}</td><td className="das">{r.das && 'DAS'}</td></tr>
      ))}
    </tbody>
  </table>
)

export const DayTable = ({ day }: { day: Day }) => (
  <div className="lines" data-n={day.lines.length}>{day.lines.map((l, i) => <LineTable key={i} line={l} />)}</div>
)

/** The age of the timetable, directly under its heading. */
export const Published = ({ call }: { call?: boolean }) => (
  <p className="published">
    Program publicat la <span className="nb">{FILE_DATE}</span>.
    {call && <>{' '}Confirmați la dispecerat ora de plecare și ce înseamnă „DAS”: <Phones />.</>}
  </p>
)
