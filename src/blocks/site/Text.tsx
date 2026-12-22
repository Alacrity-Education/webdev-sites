import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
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
} from '@/components/site/ui'

/** Running text, with a photo beside it if there is one. */
export const Prose: React.FC<
  Common & { paragraphs: string[]; list?: string[]; image?: Img; caption?: string; contain?: boolean }
> = ({ id, tint, heading, paragraphs, list, image, caption, contain, links, missing }) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className={image ? 'wrap split' : 'wrap'}>
      <div className="prose">
        {heading && <h2 className="heading">{nb(heading)}</h2>}
        <Paragraphs items={paragraphs} />
        {list && (
          <ul className="bullets">
            {list.map((l, i) => (
              <li key={i}>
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
          <Photo image={image} className={contain ? 'contain' : undefined} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)

/** A few large numbers, each with what it stands for and where it comes from. */
export const Figures: React.FC<
  Common & { items: { value: string; text: string; source?: string }[] }
> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <dl className="figures">
      {items.map((f) => (
        <div key={f.value}>
          <dt>{nb(f.value)}</dt>
          <dd>{nb(f.text)}</dd>
          {f.source && (
            <dd className="small">
              <Rich text={f.source} />
            </dd>
          )}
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
                {r.list.map((l, i) => (
                  <li key={i}>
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

/** Short titled texts in columns; `numbered` when they are steps in an order. */
export const Points: React.FC<
  Common & { numbered?: boolean; items: { title: string; text: string }[] }
> = ({ items, numbered, ...section }) => {
  const List = numbered ? 'ol' : 'ul'
  return (
    <Section {...section}>
      <List className={numbered ? 'points points--numbered' : 'points'}>
        {items.map((p) => (
          <li key={p.title}>
            <h3>{nb(p.title)}</h3>
            <p>
              <Rich text={p.text} />
            </p>
          </li>
        ))}
      </List>
    </Section>
  )
}

/** Names of the board, by function. */
export const People: React.FC<Common & { groups: { role: string; names: string[] }[] }> = ({
  groups,
  ...section
}) => (
  <Section {...section}>
    <div className="rows">
      {groups.map((g) => (
        <div key={g.role}>
          <h3>{g.role}</h3>
          <ul className="names">
            {g.names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

/** Logos, linked to each member's own site when the association gives one. */
export const Members: React.FC<Common & { items: { name: string; href?: string; logo: Img }[] }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <ul className="members">
      {items.map((m) => (
        <li key={m.name}>
          <span className="members__logo">
            <Photo image={{ ...m.logo, alt: '' }} />
          </span>
          {m.href ? <A href={m.href}>{m.name}</A> : <span>{m.name}</span>}
        </li>
      ))}
    </ul>
  </Section>
)

/** Blue band with the outline from the association's logo. */
export const Band: React.FC<{ heading: string; text: string; links: LinkItem[] }> = ({
  heading,
  text,
  links,
}) => (
  <section className="band">
    <div className="wrap">
      <div>
        <h2>{nb(heading)}</h2>
        <p className="lead">{nb(text)}</p>
        <Buttons links={links} />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/contur-alb.svg" alt="" width="483" height="342" loading="lazy" />
    </div>
  </section>
)
