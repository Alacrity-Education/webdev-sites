import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { getNews } from '@/data/site'
import type { Action } from '@/types'
import { formatDate } from '@/utilities/dates'
import { Section, type SectionProps } from './Section'

/**
 * Items from `news` in bar.json that carry `tag`, newest first.
 */
export async function News({
  tag,
  limit,
  note,
  actions,
  ...section
}: SectionProps & { tag: string; limit?: number; note?: string; actions?: Action[] }) {
  const items = (await getNews(tag)).slice(0, limit)
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="news news-list">
        {items.map((n) => (
          <li key={n.id}>
            <div>
              <time dateTime={n.date}>{formatDate(n.date)}</time>
              <H>
                <A href={n.href}>{joined(n.title)}</A>
                {n.status && <span className="tag tag-past">{n.status}</span>}
              </H>
              {n.text && <p>{joined(n.text)}</p>}
            </div>
          </li>
        ))}
      </ul>
      {note && <p className="note">{note}</p>}
      <Buttons actions={actions} />
    </Section>
  )
}
