import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Works grouped by kind: the kind on the left, its works on the right. */
export const Lists: React.FC<SectionProps & { lists: { id?: string; title: string; items: string[]; two?: boolean }[] }> = ({ lists, ...section }) => (
  <Section {...section}>
    {lists.map((l) => (
      <section className="row" id={l.id} key={l.title}>
        <h3>{joined(l.title)}</h3>
        <ul className={`ruled${l.two ? ' two' : ''}`}>
          {l.items.map((i) => (
            <li key={i}>{joined(i)}</li>
          ))}
        </ul>
      </section>
    ))}
  </Section>
)
