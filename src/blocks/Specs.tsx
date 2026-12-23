import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Technical data in groups; a value with several lines (\n) shows one per line. */
export const Specs: React.FC<SectionProps & { groups: { title: string; rows: [string, string][] }[]; note?: string }> = ({ groups, note, ...section }) => (
  <Section {...section}>
    <div className="specs">
      {groups.map((g) => (
        <section key={g.title}>
          <h3>{joined(g.title)}</h3>
          <dl>
            {g.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{joined(k)}</dt>
                {v.split('\n').map((l) => (
                  <dd key={l}>{joined(l)}</dd>
                ))}
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
