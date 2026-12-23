import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import { formatDate } from '@/hours/dates'
import { Section, type SectionProps } from './Section'

type Item = { id: string; date: string; title: string; text: string[]; items?: string[]; after?: string[]; by?: string }

/** The clinic's own announcements, always with their full date. */
export const News: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="news">
      {items.map((n) => (
        <article id={n.id} key={n.id}>
          <p className="news-date">
            <time dateTime={n.date}>{formatDate(n.date)}</time>
          </p>
          <div className="stack">
            <h2>{n.title}</h2>
            <Paragraphs text={n.text} />
            {n.items && (
              <ul className="dots">
                {n.items.map((i) => (
                  <li key={i}>
                    <Md>{i}</Md>
                  </li>
                ))}
              </ul>
            )}
            <Paragraphs text={n.after} />
            {n.by && <p className="source">Semnat de {n.by}.</p>}
          </div>
        </article>
      ))}
    </div>
  </Section>
)
