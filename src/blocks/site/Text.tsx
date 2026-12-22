import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, Button, Missing, nb, Photo, Rich, Section, type Common } from '@/components/site/ui'

const Buttons: React.FC<{ links?: LinkItem[] }> = ({ links = [] }) =>
  links.length > 0 ? (
    <p className="buttons more">
      {links.map((l) => (
        <Button key={l.href} link={l} line />
      ))}
    </p>
  ) : null

/** Text, with a picture beside it if there is one. */
export const Prose: React.FC<
  Common & {
    paragraphs: string[]
    image?: Img
    caption?: string
    /** Show the picture uncropped. */
    whole?: boolean
    links?: LinkItem[]
    missing?: string
  }
> = ({ id, tint, heading, paragraphs, image, caption, whole, links, missing }) => (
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
        <Buttons links={links} />
      </div>
      {image && (
        <figure className="figure">
          <Photo
            image={image}
            crop={whole ? undefined : 1.5}
            sizes="(max-width: 900px) 100vw, 600px"
            className={whole ? 'whole' : undefined}
          />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)

/** A photo and a few words each; the whole card leads to the page. */
export const Cards: React.FC<
  Common & { items: { title: string; meta: string; text: string; href: string; image: Img }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.href} className="card">
          <div className="card__photo">
            <Photo image={c.image} crop={1.5} sizes="(max-width: 700px) 100vw, 400px" />
          </div>
          <div className="card__text">
            <p className="meta">{c.meta}</p>
            <h3>
              <A href={c.href}>{c.title}</A>
            </h3>
            <p>{nb(c.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Two columns: a subject and what belongs to it. A value may hold several lines. */
export const Rows: React.FC<
  Common & { items: [string, string | string[]][]; missing?: string; link?: LinkItem }
> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="rows">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{nb(k)}</dt>
          <dd>
            {[v].flat().map((line) => (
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

export const Timeline: React.FC<Common & { items: [string, string][]; missing?: string }> = ({
  items,
  ...section
}) => (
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

export const Gallery: React.FC<Common & { items: { image: Img; caption: string }[] }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <div className="gallery">
      {items.map(({ image, caption }) => (
        <figure key={image.id} className="figure">
          <Photo image={image} crop={1.5} sizes="(max-width: 900px) 100vw, 600px" />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)

/** The hall in numbers beside its seating plan. */
export const Hall: React.FC<
  Common & { seats: [string, string][]; paragraphs: string[]; image: Img; links?: LinkItem[]; missing?: string }
> = ({ id, tint, heading, seats, paragraphs, image, links, missing }) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className="wrap split">
      <div className="prose">
        {heading && <h2 className="heading">{heading}</h2>}
        <dl className="seats">
          {seats.map(([n, label]) => (
            <div key={label}>
              <dd>{n}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
        {paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
        <Missing text={missing} />
        <Buttons links={links} />
      </div>
      <figure className="figure figure--plan">
        <Photo image={image} sizes="(max-width: 900px) 100vw, 460px" className="whole" />
      </figure>
    </div>
  </section>
)

/** Links with a line of explanation each: recordings, press, the network's other sites. */
export const LinkList: React.FC<Common & { items: LinkItem[]; link?: LinkItem; missing?: string }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <ul className="links">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{nb(l.label)}</A>
          {l.note && <span>{nb(l.note)}</span>}
        </li>
      ))}
    </ul>
  </Section>
)
