import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, Buttons, List, Missing, nb, Photo, Pieces, type Piece, Rich, Section, type Common } from '@/components/site/ui'

/** Running text, with an optional picture beside it. */
export const Prose: React.FC<Common & { body: Piece[]; image?: Img; caption?: string }> = ({
  body,
  image,
  caption,
  ...rest
}) => (
  <Section {...rest}>
    {image ? (
      <div className="split">
        <div className="prose">
          <Pieces items={body} />
        </div>
        <figure>
          <Photo image={image} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      </div>
    ) : (
      <div className="prose">
        <Pieces items={body} />
      </div>
    )}
  </Section>
)

/** The one card style: a white box; with `href` the title is a link. */
export const Cards: React.FC<
  Common & { items: { title: string; text?: string; href?: string; meta?: string }[] }
> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.title} className="card">
          {c.meta && <p className="card__meta">{nb(c.meta)}</p>}
          <h3>{c.href ? <A href={c.href}>{nb(c.title)}</A> : nb(c.title)}</h3>
          {c.text && (
            <p>
              <Rich text={c.text} />
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)



/** Label on the left, content on the right. Announcements, documents, facts. */
export const Rows: React.FC<
  Common & {
    items: { title: string; meta?: string; body?: Piece[]; missing?: string; links?: LinkItem[]; id?: string }[]
  }
> = ({ items, ...rest }) => (
  <Section {...rest}>
    <div className="rows">
      {items.map((r) => (
        <article key={r.title + r.meta} className="row" id={r.id}>
          <div>
            <h3>{nb(r.title)}</h3>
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

export const People: React.FC<
  Common & { items: { name: string; role: string; text: string; more: string; image: Img }[] }
> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          <Photo image={p.image} />
          <h3>{p.name}</h3>
          <p className="people__role">{nb(p.role)}</p>
          <p>
            <Rich text={p.text} />
            <br />
            <Rich text={p.more} />
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

export const Lists: React.FC<Common & { items: { title: string; list: string[] }[] }> = ({ items, ...rest }) => (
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
