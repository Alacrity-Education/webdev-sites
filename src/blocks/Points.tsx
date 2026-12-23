import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Numbered points, each with a heading. `row` sets them side by side on wide screens. */
export const Points: React.FC<SectionProps & { items: { title: string; text: string }[]; row?: boolean }> = ({ items, row, ...section }) => (
  <Section {...section}>
    <ol className={row ? 'points points-row' : 'points'}>
      {items.map((i) => (
        <li key={i.title}>
          {section.title ? <h3>{joined(i.title)}</h3> : <h2 className="as-h3">{joined(i.title)}</h2>}
          <p>
            <Md lang={section.lang}>{i.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)
