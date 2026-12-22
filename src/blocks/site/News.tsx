import React from 'react'

import { getNews, type NewsDoc } from '@/components/site/content'
import { A, nb, Photo, Rich, Section, type Common } from '@/components/site/ui'
import { PageHero } from './Heroes'

/** The newest items, on the home page. */
export const LatestNews = async ({ count, ...section }: Common & { count: number }) => {
  const news = (await getNews()).slice(0, count)
  return (
    <Section {...section}>
      <ul className="latest">
        {news.map((n) => (
          <li key={n.key}>
            <p className="date">{nb(n.when)}</p>
            <h3>
              <A href={`/stiri/${n.key}`}>{nb(n.title)}</A>
            </h3>
            <p>{nb(n.excerpt)}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Every item, by year. */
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
                <article key={n.key} className="entry">
                  <p>
                    <span className="date">{nb(n.when)}</span>
                    <br />
                    <span className="small">{n.type}</span>
                  </p>
                  <div>
                    <h3>
                      <A href={`/stiri/${n.key}`}>{nb(n.title)}</A>
                    </h3>
                    <p>{nb(n.excerpt)}</p>
                  </div>
                </article>
              ))}
          </section>
        ))}
      </div>
    </section>
  )
}

/** "## " is a heading, consecutive "- " lines are one list, the rest are paragraphs. */
const Body: React.FC<{ text: string[] }> = ({ text }) => {
  const out: React.ReactNode[] = []
  let list: string[] = []
  const flush = () => {
    if (!list.length) return
    out.push(
      <ul key={`l${out.length}`} className="bullets">
        {list.map((l, i) => (
          <li key={i}>
            <Rich text={l} />
          </li>
        ))}
      </ul>,
    )
    list = []
  }
  for (const t of text) {
    if (t.startsWith('- ')) {
      list.push(t.slice(2))
      continue
    }
    flush()
    out.push(
      t.startsWith('## ') ? (
        <h2 key={out.length}>{nb(t.slice(3))}</h2>
      ) : (
        <p key={out.length}>
          <Rich text={t} />
        </p>
      ),
    )
  }
  flush()
  return out
}

/** One item on its own page: /stiri/key. */
export const Article: React.FC<{ item: NewsDoc; newer?: NewsDoc; older?: NewsDoc }> = ({
  item,
  newer,
  older,
}) => (
  <>
    <PageHero
      title={item.title}
      meta={`${item.type}, ${item.when}`}
      back={{ label: 'Toate știrile', href: '/stiri' }}
    />
    <section className="section">
      <div className="wrap article">
        <div className="prose article__body">
          <Body text={item.text} />
          <p className="article__source">
            <A href={item.source}>Pagina originală de pe site-ul oficial</A>
          </p>
        </div>
        {item.image && (
          <figure className="article__image">
            <Photo image={item.image} eager />
            <figcaption>
              {nb(item.image.alt)}. <A href={item.image.url}>Vezi imaginea întreagă</A>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
    <nav className="wrap neighbours" aria-label="Alte știri">
      {newer && (
        <p>
          <span className="small">Mai nou</span>
          <br />
          <A href={`/stiri/${newer.key}`}>{nb(newer.title)}</A>
        </p>
      )}
      {older && (
        <p>
          <span className="small">Mai vechi</span>
          <br />
          <A href={`/stiri/${older.key}`}>{nb(older.title)}</A>
        </p>
      )}
    </nav>
  </>
)
