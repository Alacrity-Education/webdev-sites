import React from 'react'

import { type Img, type LinkItem } from '@/components/site/content'
import {
  A,
  Buttons,
  type Common,
  Missing,
  nb,
  Photo,
  type Piece,
  Pieces,
  Rich,
  Section,
} from '@/components/site/ui'

/** Running text, with an optional picture beside it. */
export const Prose: React.FC<Common & { body: Piece[]; image?: Img; caption?: string; flip?: boolean; small?: boolean }> = ({
  body,
  image,
  caption,
  flip,
  small,
  heading,
  links,
  missing,
  ...rest
}) => (
  <Section {...rest}>
    <div className={image ? (small ? 'split split--small' : flip ? 'split split--flip' : 'split') : undefined}>
      <div>
        {heading && <h2 className="heading">{nb(heading)}</h2>}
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

/** The one card style: picture on top, then text. With `href` the title is a link. */
export const Cards: React.FC<
  Common & { items: { title: string; image?: Img; href?: string; body?: Piece[]; more?: LinkItem }[] }
> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.title} className="card">
          {c.image && <Photo image={c.image} />}
          <div className="card__text">
            <h3>{c.href ? <A href={c.href}>{nb(c.title)}</A> : nb(c.title)}</h3>
            <Pieces items={c.body} />
            {c.more && (
              <p className="card__more">
                <A href={c.more.href} aria-label={`${c.more.label}: ${c.title} (pe alt site)`}>
                  {c.more.label}
                </A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Short facts side by side: a figure or a few words, and what it is. */
export const Facts: React.FC<Common & { items: { value: string; label: string }[] }> = ({
  items,
  links,
  missing,
  ...rest
}) => (
  <Section {...rest}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{nb(f.label)}</dt>
          <dd>{nb(f.value)}</dd>
        </div>
      ))}
    </dl>
    <Missing text={missing} />
    <Buttons links={links} line />
  </Section>
)

/** Label on the left, content on the right. */
export const Rows: React.FC<Common & { items: { title: string; id?: string; body: Piece[] }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <div className="rows">
      {items.map((r) => (
        <div key={r.title} className="row" id={r.id}>
          <h3>{nb(r.title)}</h3>
          <div className="prose">
            <Pieces items={r.body} />
          </div>
        </div>
      ))}
    </div>
  </Section>
)

/** One line at the end of a page: the official pages its facts come from. */
export const Source: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap source">
    <p className="small">
      <Rich text={text} />
    </p>
  </div>
)
