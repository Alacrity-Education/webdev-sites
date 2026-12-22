import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, Buttons, List, Missing, nb, Photo, Pieces, type Piece, Rich, Section, type Common } from '@/components/site/ui'

/** Running text, with an optional picture beside it. */
export const Prose: React.FC<Common & { body: Piece[]; image?: Img; caption?: string }> = ({
  body,
  image,
  caption,
  links,
  missing,
  ...rest
}) => (
  <Section {...rest}>
    <div className={image ? 'split' : undefined}>
      <div>
        <div className="prose">
          <Pieces items={body} />
        </div>
        <Missing text={missing} />
        <Buttons links={links} line />
      </div>
      {image && (
        <figure>
          <Photo image={image} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      )}
    </div>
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

/** Questions that open in place. The first one is open. */
export const Faq: React.FC<Common & { items: { q: string; a: Piece[] }[] }> = ({ items, ...rest }) => (
  <Section {...rest}>
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            <h3>{nb(f.q)}</h3>
          </summary>
          <div className="prose">
            <Pieces items={f.a} />
          </div>
        </details>
      ))}
    </div>
  </Section>
)

export const Steps: React.FC<Common & { items: string[] }> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ol className="steps">
      {items.map((t) => (
        <li key={t}>
          <span>
            <Rich text={t} />
          </span>
        </li>
      ))}
    </ol>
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
