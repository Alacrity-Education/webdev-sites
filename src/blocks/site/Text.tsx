import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, Button, Missing, nb, Photo, Rich, Section, type Common } from '@/components/site/ui'

export const Prose: React.FC<
  Common & {
    paragraphs: string[]
    image?: Img
    caption?: string
    /** The picture is a poster: show it whole. */
    poster?: boolean
    links?: LinkItem[]
    missing?: string
  }
> = ({ id, tint, heading, paragraphs, image, caption, poster, links = [], missing }) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className={image ? 'wrap split' : 'wrap'}>
      <div className="prose">
        {heading && <h2 className="heading">{nb(heading)}</h2>}
        {paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
        <Missing text={missing} />
        {links.length > 0 && (
          <p className="buttons more">
            {links.map((l) => (
              <Button key={l.href} link={l} line />
            ))}
          </p>
        )}
      </div>
      {image && (
        <figure className="figure">
          <Photo
            image={image}
            crop={poster ? undefined : 1.5}
            sizes="(max-width: 900px) 100vw, 600px"
            className={poster ? 'whole' : undefined}
          />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)

/** The three groups: a photo and a few words, the whole card leads to the page. */
export const Groups: React.FC<
  Common & { items: { title: string; meta: string; text: string; href: string; image: Img }[] }
> = ({ items, ...section }) => {
  const H = section.heading ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards cards--three">
        {items.map((c) => (
          <li key={c.href} className="card">
            <div className="card__photo">
              <Photo image={c.image} crop={1.5} sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 400px" />
            </div>
            <div className="card__text">
              <p className="card__meta">{c.meta}</p>
              <H>
                <A href={c.href}>{c.title}</A>
              </H>
              <p>{nb(c.text)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Two columns: a subject and what belongs to it. */
export const Rows: React.FC<Common & { items: [string, string][]; missing?: string }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <dl className="rows">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>
            {v.split('; ').map((line) => (
              <span key={line}>
                <Rich text={line} />
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

export const Timeline: React.FC<Common & { items: [string, string][] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="timeline">
      {items.map(([year, text]) => (
        <li key={year}>
          <b>{year}</b>
          <p>{nb(text)}</p>
        </li>
      ))}
    </ol>
  </Section>
)

/** Annual events: poster, latest edition, link to that edition. */
export const Festivals: React.FC<{
  items: { id: string; title: string; meta: string; text: string; image: Img; href: string; official?: string }[]
  missing?: string
}> = ({ items, missing }) => (
  <section className="section">
    <div className="wrap">
      <ul className="festivals">
        {items.map((f) => (
          <li key={f.id} id={f.id}>
            <Photo image={f.image} sizes="(max-width: 560px) 110px, 190px" />
            <div>
              <h2>{nb(f.title)}</h2>
              <p className="card__meta">{f.meta}</p>
              <p>{nb(f.text)}</p>
              <p className="links">
                <A href={f.href}>{f.href.startsWith('/') ? 'Ediția 2026' : 'Programul din 2026'}</A>
                {f.official && <A href={f.official}>Regulament și fișe</A>}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Missing text={missing} />
    </div>
  </section>
)

export const Spaces: React.FC<
  Common & {
    items: { title: string; meta?: string; text: string }[]
    images: { image: Img; caption: string }[]
    note: string
    missing?: string
  }
> = ({ items, images, note, missing, ...section }) => (
  <Section {...section}>
    <div className="split split--top">
      <dl className="rows">
        {items.map((s) => (
          <div key={s.title}>
            <dt>{s.title}</dt>
            <dd>
              {s.meta && <b>{s.meta}</b>}
              <span>{s.text}</span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="stack">
        {images.map(({ image, caption }) => (
          <figure key={image.id} className="figure">
            <Photo image={image} crop={1.5} sizes="(max-width: 900px) 100vw, 600px" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
    <p className="small note">
      <Rich text={note} />
    </p>
    <Missing text={missing} />
  </Section>
)

/** One subject and the links to its documents; several in a row read as a list. */
export const Docs: React.FC<Common & { text?: string[]; items: LinkItem[]; missing?: string }> = ({
  id,
  heading,
  text = [],
  items,
  missing,
}) => (
  <section id={id} className="docs">
    <div className="wrap">
      <h2>{heading}</h2>
      <div>
        {text.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
        <ul>
          {items.map((d) => (
            <li key={d.href}>
              <A href={d.href}>{d.label}</A>
              {d.note && <span className="small">{d.note}</span>}
            </li>
          ))}
        </ul>
        <Missing text={missing} />
      </div>
    </div>
  </section>
)

/** Link to the same page on the official website. */
export const Official: React.FC<LinkItem> = ({ href, label }) => (
  <section className="section">
    <p className="wrap buttons">
      <Button link={{ href, label }} line />
      <Button link={{ href: '/teatru', label: 'Toate formațiile' }} line />
    </p>
  </section>
)
