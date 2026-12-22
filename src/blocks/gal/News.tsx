import React from 'react'

import { getNews, type News } from '@/components/gal/content'
import { formatDate } from '@/components/gal/dates'
import { A, DocList, Part, Photo, Rich, tie } from '@/components/gal/ui'

export const NewsItem: React.FC<{ item: News; short?: boolean }> = ({ item: n, short }) => (
  <li className={n.image && !short ? 'news__item news__item--photo' : 'news__item'}>
    <time dateTime={n.date}>{formatDate(n.date)}</time>
    <div>
      <h3>
        <A href={n.href}>{tie(n.title)}</A>
      </h3>
      <p>
        <Rich text={n.text} />
      </p>
      {!short && n.docs && <DocList items={n.docs} />}
      {!short && n.image && <Photo image={n.image} sizes="(max-width: 700px) 100vw, 480px" />}
    </div>
  </li>
)

/** News of one or more categories; without `categories`, everything. */
export const NewsList: React.FC<{
  heading?: string
  id?: string
  intro?: string
  categories?: News['category'][]
  more?: { label: string; href: string }
}> = async ({ heading, id, intro, categories, more }) => {
  const news = (await getNews()).filter((n) => !categories || categories.includes(n.category))
  return (
    <Part heading={heading} id={id}>
      {intro && (
        <p>
          <Rich text={intro} />
        </p>
      )}
      <ul className="news">
        {news.map((n) => (
          <NewsItem key={n.id} item={n} />
        ))}
      </ul>
      {more && (
        <p>
          <A href={more.href}>{more.label}</A>
        </p>
      )}
    </Part>
  )
}
