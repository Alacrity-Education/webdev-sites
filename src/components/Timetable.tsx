import { type Direction, type Line, lines } from '@content/lines'

const Times = ({ d }: { d: Direction }) => (
  <div className="direction">
    <h4>Din {d.from} <span>spre {d.to}</span></h4>
    <ul>
      {d.times.map((t) => (
        <li key={t}>{t.endsWith('*') ? <strong>{t.slice(0, -1)}<span aria-hidden="true">*</span><span className="sr"> prin Foieni – Urziceni – Carei</span></strong> : t}</li>
      ))}
    </ul>
    {d.note && <p className="small">{d.note}</p>}
  </div>
)

export const LineTimes = ({ line }: { line: Line }) => (
  <section className="line" id={line.id} aria-labelledby={`${line.id}-t`}>
    <h2 id={`${line.id}-t`}>{line.name}</h2>
    {line.note && <p className="line-note">{line.note}</p>}
    {line.tables.map((t) => (
      <div className="table" key={t.days}>
        <h3>{t.days}</h3>
        <p className="small">{t.year ? `Orar din ${t.year}` : 'Orar publicat de firmă'}</p>
        <div className="directions">{t.directions.map((d) => <Times key={d.from + d.to} d={d} />)}</div>
        {t.notes?.map((n) => <p className="small" key={n}>{n}</p>)}
      </div>
    ))}
  </section>
)

/** Every line with the days it runs. On /program it links to the times; elsewhere `page` leads to the top of that page, where the request to phone stands. */
export const LineList = ({ page }: { page?: string }) => (
  <ul className="lines">
    {lines.map((l) => <li key={l.id}><a href={page ?? `#${l.id}`}><strong>{l.name}</strong><span>{l.days}</span></a></li>)}
  </ul>
)
