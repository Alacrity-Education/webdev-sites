import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A procedure in order. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((i) => (
        <li key={i.title}>
          <div>
            <h3>{i.title}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
)
