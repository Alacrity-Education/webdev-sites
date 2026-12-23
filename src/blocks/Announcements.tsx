import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { id: string; date: string; title: string; text: string[] }

/** The company's notices, newest first. Each opens in place with its full text; `open` ones start open. */
export const Announcements: React.FC<SectionProps & { items: Item[]; open?: number }> = ({ items, open = 0, ...section }) => (
  <Section {...section}>
    <div className="announcements">
      {items.map((i, n) => (
        <details id={i.id} key={i.id} open={n < open}>
          <summary>
            <span className="date">{joined(i.date)}</span>
            <h2>{joined(i.title)}</h2>
          </summary>
          <div className="prose">
            <Paragraphs text={i.text} />
          </div>
        </details>
      ))}
    </div>
  </Section>
)
