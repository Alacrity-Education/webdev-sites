import React from 'react'

import { type Img, type LinkItem, tel } from '@/components/site/content'
import { A, Buttons, type Common, Missing, nb, Photo, type Piece, Pieces, Rich, Section } from '@/components/site/ui'

/** Running text, with an optional picture beside it. */
export const Prose: React.FC<Common & { body: Piece[]; image?: Img; caption?: string; flip?: boolean }> = ({
  body,
  image,
  caption,
  flip,
  heading,
  links,
  missing,
  ...rest
}) => (
  <Section {...rest}>
    <div className={image ? (flip ? 'split split--flip' : 'split') : undefined}>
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

type Card = { title: string; image?: Img; href?: string; body?: Piece[]; price?: string; phone?: string; more?: LinkItem }

/** The one card style: picture on top, then text. With `href` the title is a link. `two` puts them two by two. */
export const Cards: React.FC<Common & { two?: boolean; items: Card[] }> = ({ items, two, ...rest }) => (
  <Section {...rest}>
    <ul className={two ? 'cards cards--two' : 'cards'}>
      {items.map((c) => (
        <li key={c.title} className="card">
          {c.image && <Photo image={c.image} sizes={two ? '(min-width: 700px) 580px, 100vw' : '(min-width: 700px) 380px, 100vw'} />}
          <div className="card__text">
            <h3>{c.href ? <A href={c.href}>{nb(c.title)}</A> : nb(c.title)}</h3>
            <Pieces items={c.body} />
            {c.price && (
              <p className="card__price">
                <Rich text={c.price} />
              </p>
            )}
            {c.phone && (
              <p>
                Telefon: <a href={tel(c.phone)}>{nb(c.phone)}</a>
              </p>
            )}
            {c.more && (
              <p>
                <A href={c.more.href}>{nb(c.more.label)}</A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Label on the left, content on the right. */
export const Rows: React.FC<Common & { items: { title: string; id?: string; image?: Img; body: Piece[] }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <div className="rows">
      {items.map((r) => (
        <div key={r.title} className="row" id={r.id}>
          <div>
            <h3>{nb(r.title)}</h3>
            {r.image && <Photo image={r.image} sizes="260px" />}
          </div>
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
