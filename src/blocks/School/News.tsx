import React from 'react'

import { Card } from './Card'
import { getNews } from '@/data/school'
import { noBreak } from '@/utilities/noBreak'
import { Actions, Section, SmartLink, Todo, type Action } from './shared'

/** The three latest notices. Home page. */
export const NewsTeaser: React.FC<{ title: string; text?: string; links?: Action[] }> = async ({
  title,
  text,
  links,
}) => (
  <Section title={title} text={text} wide>
    <ul className="cards">
      {(await getNews())
        .filter((n) => n.teaser !== false)
        .slice(0, 3)
        .map((n) => (
          <Card key={n.id} title={n.title} href={`/stiri#stire-${n.id}`}>
            <p className="meta">{n.when}</p>
            <p>{n.text}</p>
          </Card>
        ))}
    </ul>
    <Actions links={links} quiet />
  </Section>
)

export const NewsList: React.FC<{ todo?: string }> = async ({ todo }) => (
  <Section>
    <ul className="news">
      {(await getNews()).map((n) => (
        <li key={n.id} id={`stire-${n.id}`}>
          <p className="meta">{n.when}</p>
          <div className="prose-text">
            <h2>{n.title}</h2>
            {n.ended && <p className="status">{n.ended}</p>}
            <p>{n.text}</p>
            {n.items && (
              <ul className="ticks">
                {n.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
            {n.links && (
              <ul className="files">
                {n.links.map((l) => (
                  <li key={l.href}>
                    <SmartLink {...l} />
                    {l.note && <small>{l.note}</small>}
                  </li>
                ))}
              </ul>
            )}
            <p className="meta">
              <SmartLink label={noBreak('Anunțul pe site-ul școlii')} href={n.source} />
            </p>
          </div>
        </li>
      ))}
    </ul>
    {todo && <Todo>{todo}</Todo>}
  </Section>
)
