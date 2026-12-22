import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Articles with their publishing date, newest first. */
export const News: React.FC<SectionProps & { items: { date: string; title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="news">
      {items.map((n) => (
        <li key={n.href}>
          <p className="news-date">{joined(n.date)}</p>
          <div>
            <h3>
              <A href={n.href}>{joined(n.title)}</A>
            </h3>
            <p>{joined(n.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
