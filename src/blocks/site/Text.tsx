import React from 'react'

import { A, Buttons, type Common, Missing, nb, Photo, type Piece, Pieces, Rich, Section } from '@/components/ui'
import type { Img, Lang } from '@/site/content'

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
          <Pieces items={body} lang={rest.lang} />
        </div>
        <Missing text={missing} lang={rest.lang} />
        <Buttons links={links} lang={rest.lang} />
      </div>
      {image && (
        <figure>
          <Photo image={image} lang={rest.lang} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </Section>
)

/** The one card style: picture on top, then text. The title is the link. */
export const Cards: React.FC<Common & { items: { title: string; image: Img; href: string; body: Piece[] }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.title} className="card">
          <Photo image={c.image} lang={rest.lang} sizes="(min-width: 700px) 400px, 100vw" />
          <div className="card__text">
            <h3>
              <A href={c.href} lang={rest.lang}>
                {nb(c.title)}
              </A>
            </h3>
            <Pieces items={c.body} lang={rest.lang} />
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
            <Pieces items={r.body} lang={rest.lang} />
          </div>
        </div>
      ))}
    </div>
  </Section>
)

/** A price list. Each line has one or two prices, each with its own small label. */
type Line = { name: string; note?: string; prices: { label?: string; value: string }[] }
export const Prices: React.FC<Common & { groups: { title?: string; note?: string; lines: Line[] }[] }> = ({
  groups,
  ...rest
}) => (
  <Section {...rest}>
    <div className={groups.length > 1 ? 'prices prices--groups' : 'prices'}>
      {groups.map((g, i) => (
        <div key={g.title ?? i} className="prices__group">
          {g.title && <h3>{nb(g.title)}</h3>}
          {g.note && <p className="small">{nb(g.note)}</p>}
          <ul>
            {g.lines.map((l) => (
              <li key={l.name} className="price">
                <span className="price__name">
                  {nb(l.name)}
                  {l.note && <span className="small">{nb(l.note)}</span>}
                </span>
                <span className="price__values">
                  {l.prices.map((p) => (
                    <span key={p.label ?? p.value}>
                      {p.label && <span className="small">{nb(p.label)} </span>}
                      <strong>{nb(p.value)}</strong>
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

/** Places around the hotel, nearest first: the distance leads, the place follows. */
export const Distances: React.FC<
  Common & { items: { distance: string; title: string; href?: string; body?: Piece[] }[]; image?: Img; caption?: string }
> = ({ items, image, caption, ...rest }) => (
  <Section {...rest}>
    <div className={image ? 'split split--top' : undefined}>
      <ul className="distances">
        {items.map((d) => (
          <li key={d.title}>
            <span className="distances__km">{nb(d.distance)}</span>
            <div className="prose">
              <h3>
                {d.href ? (
                  <A href={d.href} lang={rest.lang}>
                    {nb(d.title)}
                  </A>
                ) : (
                  nb(d.title)
                )}
              </h3>
              <Pieces items={d.body} lang={rest.lang} />
            </div>
          </li>
        ))}
      </ul>
      {image && (
        <figure>
          <Photo image={image} lang={rest.lang} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </Section>
)

/** One line at the end of a page: the official pages its facts come from. */
export const Source: React.FC<{ text: string; lang: Lang }> = ({ text, lang }) => (
  <div className="wrap source">
    <p className="small">
      <Rich text={text} lang={lang} />
    </p>
  </div>
)
