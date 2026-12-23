import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { id?: string; title: string; text?: string[]; list?: string[] }

export const Columns: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((c) => (
        <div id={c.id} key={c.title}>
          <h2>{joined(c.title)}</h2>
          <Paragraphs text={c.text} />
          {c.list && (
            <ul className="bullets">
              {c.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  </Section>
)
