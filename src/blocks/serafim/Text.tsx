import React from 'react'

import type { Img, LinkItem } from '@/components/serafim/content'
import {
  A,
  Buttons,
  Missing,
  nb,
  Paragraphs,
  Photo,
  Rich,
  Section,
  type Common,
} from '@/components/serafim/ui'

/** Running text, with a photo beside it if there is one. */
export const Prose: React.FC<
  Common & { paragraphs: string[]; list?: string[]; image?: Img; caption?: string }
> = ({ id, tint, heading, paragraphs, list, image, caption, links, missing }) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className={image ? 'wrap split' : 'wrap'}>
      <div className="prose">
        {heading && <h2 className="heading">{nb(heading)}</h2>}
        <Paragraphs items={paragraphs} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Rich text={l} />
              </li>
            ))}
          </ul>
        )}
        <Missing text={missing} />
        <Buttons links={links} line />
      </div>
      {image && (
        <figure className="figure">
          <Photo image={image} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)

/** A few large numbers, each with what it stands for. */
export const Figures: React.FC<Common & { items: { value: string; text: string }[] }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <dl className="figures">
      {items.map((f) => (
        <div key={f.value}>
          <dt>{nb(f.value)}</dt>
          <dd>{nb(f.text)}</dd>
        </div>
      ))}
    </dl>
  </Section>
)

/** Two columns: a subject and what belongs to it. */
export const Rows: React.FC<
  Common & {
    items: {
      title: string
      id?: string
      text?: string[]
      list?: string[]
      links?: LinkItem[]
      missing?: string
    }[]
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="rows">
      {items.map((r) => (
        <div key={r.title} id={r.id}>
          {section.heading ? <h3>{nb(r.title)}</h3> : <h2>{nb(r.title)}</h2>}
          <div>
            <Paragraphs items={r.text} />
            {r.list && (
              <ul className="bullets">
                {r.list.map((l) => (
                  <li key={l}>
                    <Rich text={l} />
                  </li>
                ))}
              </ul>
            )}
            <Missing text={r.missing} />
            {r.links?.map((l) => (
              <p key={l.href}>
                <A href={l.href}>{nb(l.label)}</A>
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
)

/** Photo, title and a sentence. The title's link covers the card. */
export const Cards: React.FC<
  Common & { items: { title: string; text: string; href: string; image: Img }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.href} className="card">
          <Photo image={c.image} />
          <h3>
            <A href={c.href}>{nb(c.title)}</A>
          </h3>
          <p>{nb(c.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** All projects, in the order of the official site. */
export const Projects: React.FC<
  Common & {
    items: { id?: string; title: string; meta: string; text: string; href?: string; image?: Img }[]
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="projects">
      {items.map((p) => (
        <article key={p.title} id={p.id}>
          <header>
            <h2>{p.href ? <A href={p.href}>{nb(p.title)}</A> : nb(p.title)}</h2>
            <p className="small">{nb(p.meta)}</p>
          </header>
          <p>
            <Rich text={p.text} />
          </p>
          {p.image && <Photo image={p.image} />}
        </article>
      ))}
    </div>
  </Section>
)

export const Gallery: React.FC<Common & { images: { image: Img; caption: string }[] }> = ({
  images,
  ...section
}) => (
  <Section {...section}>
    <div className="gallery">
      {images.map(({ image, caption }) => (
        <figure key={image.id} className="figure">
          <Photo image={image} />
          <figcaption>{nb(caption)}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)
