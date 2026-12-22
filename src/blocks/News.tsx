import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getNews } from '@/data/site'
import type { Action } from '@/types'
import { formatDate } from '@/utilities/text'
import { Section, type SectionProps } from './Section'

/**
 * Items from content/news that carry `tag`, newest first.
 * cards: three side by side. rows: photo beside the summary. list: date and title only.
 */
export async function News({
  tag,
  limit,
  layout = 'rows',
  note,
  actions,
  ...section
}: SectionProps & { tag: string; limit?: number; layout?: 'cards' | 'rows' | 'list'; note?: string; actions?: Action[] }) {
  const items = (await getNews(tag)).slice(0, limit)
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      {note && <p className="note">{note}</p>}
      <ul className={`news news-${layout}`}>
        {items.map((n) => (
          <li key={n.id}>
            {layout !== 'list' && n.image && <Picture media={n.image} />}
            <div>
              <time dateTime={n.date}>{formatDate(n.date)}</time>
              <H>
                <A href={n.href}>{joined(n.title)}</A>
              </H>
              {n.text && <p>{joined(n.text)}</p>}
            </div>
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
