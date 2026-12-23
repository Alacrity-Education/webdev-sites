import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Colour names, with a small sample where the colour has a RAL number. */
export const Colours: React.FC<SectionProps & { groups: { title: string; note?: string; list: { name: string; hex?: string }[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="colours">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{joined(g.title)}</h3>
          {g.note && <p>{joined(g.note)}</p>}
          <ul>
            {g.list.map((c) => (
              <li key={c.name}>
                {c.hex && <span aria-hidden="true" className="swatch" style={{ background: c.hex }} />}
                {joined(c.name)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
