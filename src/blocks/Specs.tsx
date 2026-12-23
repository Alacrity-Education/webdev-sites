import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Name on the left, one or more lines on the right: machines by kind of work. */
export const Specs: React.FC<SectionProps & { items: { title: string; lines: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="specs">
      {items.map((i) => (
        <div key={i.title}>
          <dt>{i.title}</dt>
          {i.lines.map((l) => (
            <dd key={l}>
              <Md>{l}</Md>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  </Section>
)
