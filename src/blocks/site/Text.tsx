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

/** Dated links: announcements, regulations, laws. `text` is optional. */
export const Docs: React.FC<
  Common & { items: { title: string; href: string; meta: string; text?: string }[]; dates?: boolean }
> = ({ items, dates, ...rest }) => (
  <Section {...rest}>
    <ul className={dates ? 'docs docs--dates' : 'docs'}>
      {items.map((d) => (
        <li key={d.title + d.meta}>
          <p className="docs__meta">{nb(d.meta)}</p>
          <div>
            <h3>
              <A href={d.href}>{nb(d.title)}</A>
            </h3>
            {d.text && (
              <p>
                <Rich text={d.text} />
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Rankings. On phones every row becomes a small block with the column names in it. */
export const Table: React.FC<
  Common & { caption: string; columns: string[]; numeric?: number[]; rows: string[][]; note?: string }
> = ({ caption, columns, numeric = [], rows, note, ...rest }) => (
  <Section {...rest}>
    <table className={columns[0] === 'Loc' ? 'table table--rank' : 'table'}>
      <caption>{nb(caption)}</caption>
      <thead>
        <tr>
          {columns.map((c, i) => (
            <th key={c} scope="col" className={numeric.includes(i) ? 'num' : undefined}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.join()}>
            {r.map((cell, i) => (
              <td key={i} data-label={columns[i]} className={numeric.includes(i) ? 'num' : undefined}>
                <Rich text={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="small table__note">
        <Rich text={note} />
      </p>
    )}
  </Section>
)
