import React from 'react'
import { Section, type SectionProps } from './Section'

type Shade = { name: string; colour: string }

/** Colour chart, drawn like the sticks on the company's own chart. `colour` is sampled from that picture. */
export const Palette: React.FC<SectionProps & { groups: { title: string; shades: Shade[] }[]; note?: string }> = ({ groups, note, ...section }) => (
  <Section {...section}>
    <div className="palette">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.shades.map((s) => (
              <li key={s.name}>
                <span aria-hidden="true" className="stick" style={{ background: s.colour }} />
                {s.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    {note && <p className="muted">{note}</p>}
  </Section>
)
