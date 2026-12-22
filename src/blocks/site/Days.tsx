import React from 'react'

import { type Common, nb, Section } from '@/components/site/ui'

type Step = { text: string; time?: string }
export type Day = { title: string; hours: string; note?: string; steps?: Step[] }

/** The short and the long programme side by side. A time is shown only where the kindergarten gives one. */
export const Days: React.FC<Common & { items: Day[] }> = ({ items, ...rest }) => (
  <Section {...rest}>
    <div className="days">
      {items.map((d) => (
        <article key={d.title} className="day">
          <h3>{nb(d.title)}</h3>
          <p className="day__hours">{nb(d.hours)}</p>
          {d.note && <p className="day__note">{nb(d.note)}</p>}
          {d.steps && (
            <ol className="day__steps">
              {d.steps.map((s, i) => (
                <li key={i}>
                  <span>{nb(s.text)}</span>
                  {s.time && <time>{s.time}</time>}
                </li>
              ))}
            </ol>
          )}
        </article>
      ))}
    </div>
  </Section>
)
