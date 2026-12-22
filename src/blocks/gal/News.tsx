import React from 'react'

import { getNews, type News } from '@/components/gal/content'
import { formatDate } from '@/components/gal/dates'
import { A, Part, Rich, tie } from '@/components/gal/ui'

export const NewsItems: React.FC<{ items: News[] }> = ({ items }) => (
  <ul className="news">
    {items.map((n) => (
      <li key={n.id}>
        <time dateTime={n.date}>{formatDate(n.date)}</time>
        <div>
          <h3>
            <A href={n.href}>{tie(n.title)}</A>
          </h3>
          <p>
            <Rich text={n.text} />
          </p>
        </div>
      </li>
    ))}
  </ul>
)

export const NewsList: React.FC<{ more?: { label: string; href: string } }> = async ({ more }) => (
  <Part>
    <NewsItems items={await getNews()} />
    {more && (
      <p>
        <A href={more.href}>{more.label}</A>
      </p>
    )}
  </Part>
)
