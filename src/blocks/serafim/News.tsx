import React from 'react'

import { getNews, type NewsDoc } from '@/components/serafim/content'
import { A, nb, Paragraphs, Photo, Section, type Common } from '@/components/serafim/ui'

const Entry: React.FC<{ n: NewsDoc }> = ({ n }) => (
  <article id={n.key} className={n.image ? 'entry entry--photo' : 'entry'}>
    <p className="entry__date">{nb(n.when)}</p>
    <div>
      <h3>{nb(n.title)}</h3>
      <Paragraphs items={n.text} />
      <p className="small">
        <A href={n.source}>Postarea de pe site-ul oficial</A>
      </p>
    </div>
    {n.image && <Photo image={n.image} />}
  </article>
)

/** The newest posts, on the home page. */
export const LatestNews = async ({ count, ...section }: Common & { count: number }) => {
  const news = (await getNews()).slice(0, count)
  return (
    <Section {...section}>
      <ul className="latest">
        {news.map((n) => (
          <li key={n.key}>
            <p className="entry__date">{nb(n.when)}</p>
            <h3>
              <A href={`/stiri#${n.key}`}>{nb(n.title)}</A>
            </h3>
            <p>{nb(n.text[0]!)}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Every post, by year. */
export const NewsArchive = async () => {
  const news = await getNews()
  const years = [...new Set(news.map((n) => n.date.slice(0, 4)))]
  return (
    <section className="section">
      <div className="wrap">
        <nav aria-label="Știri pe ani">
          <ul className="years">
            {years.map((y) => (
              <li key={y}>
                <a href={`#an-${y}`}>{y}</a>
              </li>
            ))}
          </ul>
        </nav>
        {years.map((y) => (
          <section key={y} id={`an-${y}`} className="year">
            <h2 className="heading">{y}</h2>
            {news
              .filter((n) => n.date.startsWith(y))
              .map((n) => (
                <Entry key={n.key} n={n} />
              ))}
          </section>
        ))}
      </div>
    </section>
  )
}
