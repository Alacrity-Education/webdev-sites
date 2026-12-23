import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Dated announcements, newest first. */
export const News: React.FC<SectionProps & { items: { date: string; title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="news">
      {items.map((n) => (
        <li key={n.date}>
          <p className="news-date">{n.date}</p>
          <div>
            <h2>{n.title}</h2>
            <p>
              <Md>{n.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
