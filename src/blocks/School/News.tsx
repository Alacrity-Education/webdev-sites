import React from 'react'

import { Card } from './Card'
import { Photo } from '@/components/Photo'
import { getNews } from '@/data/school'
import { noBreak } from '@/utilities/noBreak'
import { Actions, Section, SmartLink, Todo, type Action } from './shared'

/** The three latest events that have a poster. Home page. */
export const NewsTeaser: React.FC<{ title: string; text: string; links?: Action[] }> = async ({
  title,
  text,
  links,
}) => {
  const items = (await getNews()).filter((n) => n.image).slice(0, 3)
  return (
    <Section title={title} text={text}>
      <ul className="cards">
        {items.map((n) => (
          <Card
            key={n.id}
            title={n.title}
            image={n.image}
            poster
            sizes="(min-width: 64rem) 25rem, 100vw"
          >
            <p>{noBreak(n.when)}</p>
            {n.place && <p className="meta">{n.place}</p>}
          </Card>
        ))}
      </ul>
      <Actions links={links} />
    </Section>
  )
}

export const NewsList: React.FC<{ todo?: string }> = async ({ todo }) => {
  const items = await getNews()
  const years = [...new Set(items.map((n) => n.date.slice(0, 4)))]
  return (
    <>
      {years.map((y, i) => (
        <Section key={y} title={y}>
          <ul className="cards cards-two">
            {items
              .filter((n) => n.date.startsWith(y))
              .map((n) => (
                <li key={n.id} className="card is-row">
                  {n.image && (
                    <Photo
                      media={n.image}
                      sizes="(min-width: 40rem) 11rem, 100vw"
                      className="card-image is-poster"
                    />
                  )}
                  <div className="card-text">
                    <p className="meta">
                      {n.kind} · {noBreak(n.when)}
                    </p>
                    <h3 className="card-title">{n.title}</h3>
                    {n.place && <p className="meta">{n.place}</p>}
                    <p>{noBreak(n.text)}</p>
                    <p>
                      <SmartLink label={noBreak('Anunțul pe site-ul școlii')} href={n.source} />
                    </p>
                  </div>
                </li>
              ))}
          </ul>
          {todo && i === years.length - 1 && <Todo>{todo}</Todo>}
        </Section>
      ))}
    </>
  )
}
