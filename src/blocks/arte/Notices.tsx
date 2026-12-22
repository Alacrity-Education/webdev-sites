import React from 'react'

import { getNews, type NewsDoc } from '@/components/arte/content'
import { formatDate } from '@/components/arte/dates'
import { Links, nb, Rich, Section, type Common } from '@/components/arte/ui'

const Notice: React.FC<{ item: NewsDoc; short?: boolean }> = ({ item, short }) => (
  <li id={short ? undefined : `anunt-${item.id}`}>
    <p className="notice__date">{item.pinned ? 'Anunț permanent' : formatDate(item.date)}</p>
    <div>
      <h3>{nb(item.title)}</h3>
      <p>
        <Rich text={item.text} />
      </p>
      <Links items={item.links} />
    </div>
  </li>
)

/** The notice board (content/news). The pinned notice comes first. */
export const Notices = async ({ limit, ...section }: Common & { limit?: number }) => {
  const news = await getNews()
  const dated = news.filter((n) => !n.pinned)
  return (
    <Section {...section}>
      <ul className="notices">
        {news
          .filter((n) => n.pinned)
          .map((n) => (
            <Notice key={n.id} item={n} short={Boolean(limit)} />
          ))}
        {(limit ? dated.slice(0, limit) : dated).map((n) => (
          <Notice key={n.id} item={n} short={Boolean(limit)} />
        ))}
      </ul>
    </Section>
  )
}
