import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Dated notices, newest first. */
export const News: React.FC<SectionProps & { items: { date: string; title: string; text: string }[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ol className="news">
        {items.map((n) => (
          <li key={n.date}>
            <span className="date">{n.date}</span>
            <div className="stack">
              <H>{n.title}</H>
              <p>
                <Md>{n.text}</Md>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
