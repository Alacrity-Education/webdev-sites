import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

export type EventRow = { when?: string; what: string; where?: string }
type Year = { id: string; year: string; groups: { title?: string; rows: EventRow[] }[] }

const Rows: React.FC<{ rows: EventRow[] }> = ({ rows }) => (
  <ul className="events">
    {rows.map((r) => (
      <li key={(r.when ?? '') + r.what + (r.where ?? '')}>
        <span className="when">{r.when && joined(r.when)}</span>
        <span className="what">{joined(r.what)}</span>
        {r.where && <span className="where">{joined(r.where)}</span>}
      </li>
    ))}
  </ul>
)

/** Past events by year, with a row of links to the years. */
export const Events: React.FC<{ navTitle: string; years: Year[]; campaigns: { id: string; title: string; text?: string[]; rows: EventRow[] } }> = ({
  navTitle,
  years,
  campaigns,
}) => (
  <div className="wrap events-page">
    <nav aria-label={navTitle} className="chips">
      <ul>
        {years.map((y) => (
          <li key={y.id}>
            <a href={`#${y.id}`}>{y.year}</a>
          </li>
        ))}
        <li>
          <a href={`#${campaigns.id}`}>{campaigns.title}</a>
        </li>
      </ul>
    </nav>
    {years.map((y) => (
      <section className="year" id={y.id} key={y.id}>
        <h2>{y.year}</h2>
        <div>
          {y.groups.map((g, i) => (
            <React.Fragment key={i}>
              {g.title && <h3>{g.title}</h3>}
              <Rows rows={g.rows} />
            </React.Fragment>
          ))}
        </div>
      </section>
    ))}
    <section className="year year-wide" id={campaigns.id}>
      <h2>{campaigns.title}</h2>
      <div>
        <Paragraphs text={campaigns.text} />
        <Rows rows={campaigns.rows} />
      </div>
    </section>
  </div>
)
