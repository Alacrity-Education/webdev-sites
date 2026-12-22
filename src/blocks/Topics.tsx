import React from 'react'
import type { Action } from '@/types'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Topic = { title: string; id?: string; links: (Action & { date?: string })[] }

/** Subjects, each with its articles and the year they were published. */
export const Topics: React.FC<SectionProps & { items: Topic[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="topics">
      {items.map((t) => (
        <div id={t.id} key={t.title}>
          <h3>{joined(t.title)}</h3>
          <ul>
            {t.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{joined(l.label)}</A>
                {l.date && <span className="when"> {l.date}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
