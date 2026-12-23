import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Row = { id: string; name: string; text: string[] }

/** Services: the name on the left, what it covers on the right. Every row can be linked to. */
export const Rows: React.FC<SectionProps & { items: Row[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((r) => (
        <li id={r.id} key={r.id}>
          <h3>{joined(r.name)}</h3>
          <div>
            <Paragraphs text={r.text} />
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
