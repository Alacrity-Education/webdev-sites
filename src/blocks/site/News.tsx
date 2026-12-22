import React from 'react'

import { getNews } from '@/components/site/content'
import { formatDate } from '@/components/site/dates'
import { A, Part, Rich, tie } from '@/components/site/ui'

/** Dated documents and notices, newest first. */
export const NewsItems: React.FC<{ count?: number }> = async ({ count }) => (
  <ul className="news">
    {(await getNews()).slice(0, count).map((n) => (
      <li key={n.id}>
        <time dateTime={n.date}>{tie(formatDate(n.date))}</time>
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

export const NewsList: React.FC = () => (
  <Part>
    <NewsItems />
  </Part>
)
