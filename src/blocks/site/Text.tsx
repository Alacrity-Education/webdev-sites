import React from 'react'

import type { LinkItem } from '@/components/site/content'
import {
  Buttons,
  List,
  Missing,
  nb,
  Pieces,
  type Piece,
  Section,
  type Common,
} from '@/components/site/ui'

/** Running text. */
export const Prose: React.FC<Common & { body: Piece[] }> = ({ body, ...rest }) => (
  <Section {...rest}>
    <div className="prose">
      <Pieces items={body} />
    </div>
  </Section>
)

/** Label on the left, content on the right. Announcements, documents, facts. */
export const Rows: React.FC<
  Common & {
    items: {
      title: string
      meta?: string
      body?: Piece[]
      missing?: string
      links?: LinkItem[]
      id?: string
    }[]
  }
> = ({ items, ...rest }) => {
  // Without a section heading, the row titles come right under the page title.
  const Title = rest.heading ? 'h3' : 'h2'
  return (
    <Section {...rest}>
      <div className="rows">
        {items.map((r) => (
          <article key={r.title + r.meta} className="row" id={r.id}>
            <div>
              <Title className="row__title">{nb(r.title)}</Title>
              {r.meta && <p className="small">{nb(r.meta)}</p>}
            </div>
            <div className="prose">
              <Pieces items={r.body} />
              <Missing text={r.missing} />
              <Buttons links={r.links} line />
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export const Lists: React.FC<Common & { items: { title: string; list: string[] }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <div className="columns">
      {items.map((c) => (
        <div key={c.title}>
          <h3>{nb(c.title)}</h3>
          <List items={c.list} />
        </div>
      ))}
    </div>
  </Section>
)
