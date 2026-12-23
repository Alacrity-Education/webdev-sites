import React from 'react'
import { type Day, summary } from '@/utilities/hours'

/** "CAS": the hours are under contract with the health insurance house. */
export const Cas: React.FC = () => (
  <abbr className="cas" title="în contract cu Casa de Asigurări de Sănătate">
    CAS
  </abbr>
)

/** One person's week, days with the same hours together. */
export const Hours: React.FC<{ days: Day[] }> = ({ days }) => (
  <dl className="hours">
    {summary(days).map((r) => (
      <div key={r.days}>
        <dt>{r.days}</dt>
        <dd>
          {r.t.map((t) => (
            <span className="time" key={t}>
              {t}
            </span>
          ))}
          {r.cas && <Cas />}
        </dd>
      </div>
    ))}
  </dl>
)
