import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Products, services or machines, one per line, in two columns where they fit. */
export const List: React.FC<SectionProps & { items: string[]; after?: string[] }> = ({ items, after, title, id, text }) => (
  <Section id={id} text={text} title={title}>
    <ul className="list">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
    <Paragraphs text={after} />
  </Section>
)
