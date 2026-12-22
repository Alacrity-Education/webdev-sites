import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { date: string; title: string; text: string }

/** Past announcements: date on the left, title and details on the right. */
export const Events: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="events">
      {items.map((e) => (
        <li key={e.date + e.title}>
          <p className="events-date">{e.date}</p>
          <div>
            <h3>{joined(e.title)}</h3>
            <p>
              <Md>{e.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
)
