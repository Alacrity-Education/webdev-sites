import React from 'react'
import type { Chart as ChartData } from '@/types'
import { A, joined } from './Md'

/** The firm's services as a flow chart, the drawing it uses for "Organizarea înseamnă eficiență". Lines are CSS. */
export const Chart: React.FC<{ chart: ChartData }> = ({ chart }) => (
  <div className="chart">
    <p className="chart-root">{chart.root}</p>
    <ul className="chart-groups">
      {chart.groups.map((g) => (
        <li key={g.label}>
          <A className="chart-node" href={g.href}>
            {g.label}
          </A>
          <ul className="chart-leaves">
            {g.items.map((i) => (
              <li key={i}>
                <span>{joined(i)}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </div>
)
