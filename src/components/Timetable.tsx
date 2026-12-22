import { stopKey, type Direction, type Route } from '@content/routes'

const Place = ({ town, place }: { town: string; place: string }) => (
  <>{town}{place && <small> {place}</small>}</>
)

/** `cols` are the trips (counted from 0) in this table. */
function Grid({ d, cols, className, caption }: { d: Direction; cols: number[]; className?: string; caption: string }) {
  const one = d.stops[0]!.times.length === 1
  return (
    <table className={`tt ${className ?? ''}`} data-cols={cols.length}>
      <caption className={className === 'tt-part' ? '' : 'sr'}>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Stația</th>
          {cols.map((i) => <th key={i} scope="col">{one ? 'Ora' : <><span className="cursa">Cursa </span>{i + 1}</>}</th>)}
        </tr>
      </thead>
      <tbody>
        {d.stops.map((s, r) => (
          <tr key={r}>
            <th scope="row"><Place town={s.town} place={s.place} /></th>
            {cols.map((i) => <td key={i}>{s.times[i]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Only the first departure is published: one row for each trip. */
function Departures({ d }: { d: Direction }) {
  const s = d.stops[0]!
  return (
    <table className="tt tt-short">
      <caption className="sr">Plecări din {s.town} spre {d.to}</caption>
      <thead><tr><th scope="col">Cursa</th><th scope="col">{/^autogara$/i.test(s.raw) ? 'Autogara' : `Plecare din ${s.town}${s.place && ` ${s.place}`}`}</th></tr></thead>
      <tbody>{s.times.map((t, i) => <tr key={i}><th scope="row">Cursa {i + 1}</th><td>{t}</td></tr>)}</tbody>
    </table>
  )
}

export function Timetables({ route }: { route: Route }) {
  if (route.slug === 'barlad-vaslui') {
    const [a, b] = route.directions.map((d) => d.stops[0]!.times)
    return (
      <table className="tt tt-short">
        <caption className="sr">Plecări din Bârlad și din Vaslui</caption>
        <thead><tr><th scope="col">Cursa</th><th scope="col">Bârlad</th><th scope="col">Vaslui</th></tr></thead>
        <tbody>{a!.map((t, i) => <tr key={i}><th scope="row">Cursa {i + 1}</th><td>{t}</td><td>{b![i]}</td></tr>)}</tbody>
      </table>
    )
  }
  const trips = Math.max(...route.directions.map((d) => d.stops[0]!.times.length))
  const wide = trips > 5 && route.directions[0]!.stops.length > 1
  return (
    <div className={wide ? 'ways ways-wide' : 'ways'}>
      {route.directions.map((d, n) => {
        const all = d.stops[0]!.times.map((_, i) => i)
        const label = `${stopKey(d.stops[0]!)} – ${d.to}`
        return (
          <section key={n} id={n ? 'intors' : 'dus'}>
            <h2><span>{n ? 'Întors' : 'Dus'}</span> {d.from} – {d.to}</h2>
            {d.stops.length === 1 ? <Departures d={d} /> : wide ? (
              <>
                <Grid d={d} cols={all} className="tt-all" caption={label} />
                {[0, 4, 8].map((k) => {
                  const cols = all.slice(k, k + 4)
                  return cols.length > 0 && <Grid key={k} d={d} cols={cols} className="tt-part" caption={`Cursele ${k + 1}–${k + cols.length}`} />
                })}
              </>
            ) : <Grid d={d} cols={all} caption={label} />}
          </section>
        )
      })}
    </div>
  )
}
