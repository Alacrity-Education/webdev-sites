import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type List = { title: string; items: [string, number][] }

/** Lists with a number for each entry, side by side on wide screens. */
export const Quantities: React.FC<SectionProps & { lists: List[] }> = ({ lists, ...section }) => (
  <Section {...section}>
    <div className="quantities">
      {lists.map((l) => (
        <section key={l.title}>
          <h3>{joined(l.title)}</h3>
          <dl>
            {l.items.map(([name, n]) => (
              <div key={name}>
                <dt>{joined(name)}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  </Section>
)
