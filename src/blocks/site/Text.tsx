import React from 'react'

import { type Img } from '@/components/site/content'
import { A, Buttons, type Common, Missing, nb, Photo, type Piece, Pieces, Rich, Section } from '@/components/site/ui'

/** Running text, with an optional picture beside it. `plain` shows the picture at its own size. */
export const Prose: React.FC<
  Common & { body: Piece[]; image?: Img; caption?: string; flip?: boolean; plain?: boolean }
> = ({ body, image, caption, flip, plain, heading, links, missing, ...rest }) => (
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
        <figure className={plain ? 'plain' : image.height > image.width ? 'square' : undefined}>
          <Photo image={image} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </Section>
)

/** The one card style: picture on top, then text. With `href` the title is a link. */
export const Cards: React.FC<Common & { items: { title: string; image?: Img; href?: string; body?: Piece[] }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.title} className="card">
          {c.image && <Photo image={c.image} sizes="(min-width: 700px) 400px, 100vw" />}
          <div className="card__text">
            <h3>{c.href ? <A href={c.href}>{nb(c.title)}</A> : nb(c.title)}</h3>
            <Pieces items={c.body} />
          </div>
        </li>
      ))}
    </ul>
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
