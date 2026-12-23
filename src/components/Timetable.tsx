import type { Route } from '@content/routes'

/** Both directions of one route. The days are written under each time, never shown by colour alone. */
export const Timetable = ({ route }: { route: Route }) => (
  <div className="times">
    {route.directions.map((d) => (
      <div key={d.from}>
        <h3>Plecări din {d.from}</h3>
        <ul>
          {d.runs.map((r) => (
            <li key={r.time} data-week={r.week || undefined}>
              <strong>{r.time}</strong>
              {r.week && <span>luni–vineri</span>}
              {r.note && <span>{r.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)
