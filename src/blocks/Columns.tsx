import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short texts or lists side by side. */
export const Columns: React.FC<SectionProps & { items: { title: string; text?: string; list?: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={items.length === 2 ? 'columns columns-2' : 'columns'}>
      {items.map((i) => (
        <li key={i.title}>
          <h3>{joined(i.title)}</h3>
          {i.text && (
            <p>
              <Md>{i.text}</Md>
            </p>
          )}
          {i.list && (
            <ul className="bullets">
              {i.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
