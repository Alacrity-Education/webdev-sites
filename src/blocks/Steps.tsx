import React from 'react'
import { joined } from '@/components/Md'
import { A } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Step = { name: string; text: string; href: string }

/** The services in the order a customer needs them, strung on one red pipe. */
export const Steps: React.FC<SectionProps & { items: Step[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s.name}>
          <h3>
            <A href={s.href}>{joined(s.name)}</A>
          </h3>
          <p>{joined(s.text)}</p>
        </li>
      ))}
    </ol>
  </Section>
)
