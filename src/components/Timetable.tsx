import type { Direction, Run } from '@content/timetable'

import { Star } from './Bits'

const ROMAN = ['I', 'II', 'III', 'IV']

const Rows = ({ days, runs }: { days: string; runs: Run[] }) => (
  <tbody>
    <tr><th className="days" colSpan={5} scope="rowgroup">{days}</th></tr>
    {runs.map((run, i) => (
      <tr key={run[0]}>
        <th scope="row"><span className="word">Cursa </span>{ROMAN[i]}</th>
        {run.map((time) => <td key={time}>{time}</td>)}
      </tr>
    ))}
  </tbody>
)

/** One direction: the stops stand as stars on the road, their times under them. */
export const Timetable = ({ d }: { d: Direction }) => (
  <table className="timetable" aria-labelledby={d.id}>
    <thead>
      <tr>
        <th scope="col"><span className="sm-hidden">Cursa</span></th>
        {d.stops.map((s) => <th key={s} scope="col"><Star /><span>{s}</span></th>)}
      </tr>
    </thead>
    <Rows days="Luni – vineri" runs={d.week} />
    <Rows days="Duminică" runs={d.sunday} />
  </table>
)
