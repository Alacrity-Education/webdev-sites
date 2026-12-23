import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Lists or short texts under their own headings, in columns. */
export const Groups: React.FC<SectionProps & { items: { title: string; text?: string; list?: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="groups">
      {items.map((g) => (
        <div key={g.title}>
          <h3>{joined(g.title)}</h3>
          {g.text && <p>{joined(g.text)}</p>}
          {g.list && (
            <ul className="bullets">
              {g.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  </Section>
)
