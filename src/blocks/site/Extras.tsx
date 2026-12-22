import React from 'react'

import type { Img } from '@/components/site/content'
import { nb, Photo, Rich, Section, type Common } from '@/components/site/ui'

import { PhoneList, type PhoneItem } from './Heroes'

/** Photos at one size, with a caption under each. */
export const Gallery: React.FC<Common & { items: { image: Img; caption: string }[]; source: string }> = ({
  items,
  source,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="gallery">
      {items.map((g) => (
        <li key={g.image.id}>
          <figure>
            <Photo image={g.image} sizes="(min-width: 1000px) 24rem, (min-width: 620px) 50vw, 100vw" />
            <figcaption>{nb(g.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <p className="small gallery__source">
      <Rich text={source} />
    </p>
  </Section>
)

/** The admission telephones, large enough to tap. */
export const Phones: React.FC<Common & { items: PhoneItem[]; note: string }> = ({ items, note, ...rest }) => (
  <Section {...rest}>
    <div className="panel panel--wide">
      <PhoneList items={items} />
    </div>
    <p>
      <Rich text={note} />
    </p>
  </Section>
)

export const Quote: React.FC<{ quote: string; source: string }> = ({ quote, source }) => (
  <section className="quote">
    <figure className="wrap">
      <blockquote>„{nb(quote)}”</blockquote>
      <figcaption>{nb(source)}</figcaption>
    </figure>
  </section>
)

export const Hours: React.FC<Common & { items: { who: string; days: string; hours: string }[]; note: string }> = ({
  items,
  note,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="cards">
      {items.map((h) => (
        <li key={h.who} className="card">
          <h3>{h.who}</h3>
          <p>{h.days}</p>
          <p className="hours">{nb(h.hours)}</p>
        </li>
      ))}
    </ul>
    <p className="after">{nb(note)}</p>
  </Section>
)
