import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { date: string; iso: string; title: string; text: string; href?: string; link?: string }

/** Dated news, newest first. */
export const News: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="news">
      {items.map((n) => (
        <li key={n.iso + n.title}>
          <time dateTime={n.iso}>{n.date}</time>
          <div>
            <h3>{joined(n.title)}</h3>
            <p>{joined(n.text)}</p>
            {n.href && (
              <p>
                <A href={n.href}>{n.link}</A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  </Section>
)
