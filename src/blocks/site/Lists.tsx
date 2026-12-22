import React from 'react'

import { Buttons, type Common, Missing, nb, Rich, Section } from '@/components/site/ui'
import { formatRange } from '@/site/dates'

type Price = { item: string; note?: string; price: string }

/** Price list, with its date and what to do next beside it. */
export const Prices: React.FC<Common & { items: Price[]; note?: string }> = ({
  items,
  note,
  links,
  missing,
  ...rest
}) => (
  <Section {...rest}>
    <div className="pricing">
      <dl className="prices">
        {items.map((p) => (
          <div key={p.item}>
            <dt>
              {nb(p.item)}
              {p.note && <span className="small">{nb(p.note)}</span>}
            </dt>
            <dd>{nb(p.price)}</dd>
          </div>
        ))}
      </dl>
      <div>
        {note && (
          <p className="notice">
            <Rich text={note} />
          </p>
        )}
        <Missing text={missing} />
        <Buttons links={links} line />
      </div>
    </div>
  </Section>
)

/** `start`/`end` are YYYY-MM-DD; `when` is for sources that give only a month or a season. */
type Dated = { start?: string; end?: string; when?: string; text: string }

const DateList: React.FC<{ items: Dated[] }> = ({ items }) => (
  <ul className="dates">
    {items.map((d) => (
      <li key={(d.start ?? d.when) + d.text}>
        <span className="dates__when">{nb(d.when ?? formatRange(d.start!, d.end))}</span>
        <span>
          <Rich text={d.text} />
        </span>
      </li>
    ))}
  </ul>
)

export const Dates: React.FC<Common & { items: Dated[]; note?: string }> = ({ items, note, ...rest }) => (
  <Section {...rest}>
    <DateList items={items} />
    {note && (
      <p className="notice">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

/** Older lists, one closed panel for each year. */
export const Seasons: React.FC<Common & { years: { year: string; items: Dated[] }[] }> = ({ years, ...rest }) => (
  <Section {...rest}>
    <div className="seasons">
      {years.map((y) => (
        <details key={y.year}>
          <summary>
            <h3>{y.year}</h3>
            <span>{y.items.length === 1 ? 'o competiție' : `${y.items.length} competiții`}</span>
          </summary>
          <DateList items={y.items} />
        </details>
      ))}
    </div>
  </Section>
)
