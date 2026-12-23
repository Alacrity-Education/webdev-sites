import React from 'react'
import { Section, type SectionProps } from './Section'

type Row = { name: string; from: number; to: number }

const SCALE = 0.36 // px per mm: the 200 mm stone is 72 px wide
const mm = (n: number) => String(n).replace('.', ',')

/** The aggregate sizes. Beside each one stands its largest grain, all drawn to the same scale. */
export const Grains: React.FC<SectionProps & { columns: { title: string; rows: Row[] }[][]; note: string }> = ({ columns, note, ...section }) => (
  <Section {...section}>
    <div className="grains">
      {columns.map((groups, i) => (
        <div key={i}>
          {groups.map((g) => (
            <div className="grain-group" key={g.title}>
              <h3>{g.title}</h3>
              <ul>
                {g.rows.map((r) => (
                  <li key={r.name + r.from + r.to}>
                    <span className="grain" aria-hidden="true">
                      <i style={{ width: Math.max(2, r.to * SCALE), height: Math.max(2, r.to * SCALE) }} />
                    </span>
                    <span>{r.name}</span>
                    <strong>
                      {mm(r.from)}–{mm(r.to)}&nbsp;mm
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
    <p className="muted">{note}</p>
  </Section>
)
