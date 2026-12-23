import { DAY_KEYS, DAY_NAMES, type Route } from '@content/routes'

/** The published tables of one route, one for each kind of day, with the same lines and empty cells. */
export const Timetables = ({ route: r }: { route: Route }) => (
  <div className="days">
    {DAY_KEYS.map((day) => {
      const rows = r.days[day]
      return (
        <section key={day}>
          <h2>{DAY_NAMES[day]}{rows && <span className="year"> orar din {r.year}</span>}</h2>
          {rows ? (
            <table className="tt">
              <caption className="sr">{r.name}, {DAY_NAMES[day].toLowerCase()}, orar din {r.year}</caption>
              <thead><tr>{r.towns.map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
              <tbody>
                {rows.map((row, n) => (
                  <tr key={n}>
                    {row.map((t, i) => <td key={i}>{t ?? <span className="blank" aria-label="fără oră">–</span>}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <p className="none">Întrebați la telefon.</p>}
        </section>
      )
    })}
  </div>
)
