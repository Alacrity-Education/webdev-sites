import React from 'react'

import { getAcademicians, type Img, type LinkItem } from '@/components/casa/content'
import { A, Button, Missing, nb, Photo, Rich, Section, type Common } from '@/components/casa/ui'

/** Practical facts in a row, right under the opening photo. */
export const Facts: React.FC<{
  items: { title: string; text: string; link?: LinkItem; missing?: string }[]
}> = ({ items }) => (
  <section className="section" aria-label="Pe scurt">
    <div className="wrap columns columns--ruled">
      {items.map((f) => (
        <div key={f.title}>
          <h2>{f.title}</h2>
          <p>
            <Rich text={f.text} />
          </p>
          <Missing text={f.missing} />
          {f.link && (
            <p>
              <A href={f.link.href}>{f.link.label}</A>
            </p>
          )}
        </div>
      ))}
    </div>
  </section>
)

export const Prose: React.FC<
  Common & {
    paragraphs: string[]
    image?: Img
    caption?: string
    /** The picture is a poster: show it whole. */
    poster?: boolean
    /** Picture on the left. */
    flip?: boolean
    link?: LinkItem
    links?: LinkItem[]
    missing?: string
  }
> = ({ id, tint, heading, paragraphs, image, caption, poster, flip, link, links, missing }) => {
  const buttons = links ?? (link ? [link] : [])
  return (
    <section id={id} className={tint ? 'section section--tint' : 'section'}>
      <div className={image ? `wrap split${flip ? ' split--flip' : ''}` : 'wrap'}>
        <div className="prose">
          {heading && <h2 className="heading">{nb(heading)}</h2>}
          {paragraphs.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
          <Missing text={missing} />
          {buttons.length > 0 && (
            <p className="buttons more">
              {buttons.map((l) => (
                <Button key={l.href} link={l} line />
              ))}
            </p>
          )}
        </div>
        {image && (
          <figure className={poster ? 'figure figure--poster' : 'figure'}>
            <Photo image={image} crop={poster ? undefined : 1.5} sizes="(max-width: 900px) 100vw, 600px" />
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}

/** Cards without a picture. */
export const TextCards: React.FC<
  Common & {
    items: { title: string; meta?: string; text: string; link?: LinkItem }[]
    missing?: string
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards cards--three">
      {items.map((c) => (
        <li key={c.title} className="card">
          <div className="card__text">
            {c.meta && <p className="card__meta">{c.meta}</p>}
            <h3>{c.title}</h3>
            <p>{nb(c.text)}</p>
            {c.link && (
              <p>
                <A href={c.link.href}>{c.link.label}</A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Two columns: a subject and what belongs to it. */
export const Rows: React.FC<
  Common & { items: [string, string][]; note?: string; missing?: string; link?: LinkItem }
> = ({ items, note, ...section }) => (
  <Section {...section}>
    <dl className="rows">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>
            <Rich text={v} />
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="small note">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

export const Quote: React.FC<Common & { paragraphs: string[]; author: string }> = ({
  paragraphs,
  author,
  ...section
}) => (
  <Section {...section}>
    <figure className="quote">
      <blockquote>
        {paragraphs.map((p, i) => (
          <p key={p}>
            {i === 0 && '„'}
            {nb(p)}
            {i === paragraphs.length - 1 && '”'}
          </p>
        ))}
      </blockquote>
      <figcaption>{author}</figcaption>
    </figure>
  </Section>
)

/** The drawn portraits: all of them, or `only` these slugs in this order. */
export const Academicians = async ({
  only,
  ...section
}: Common & { only?: string[]; link?: LinkItem }) => {
  const all = await getAcademicians()
  const people = only ? only.flatMap((s) => all.filter((a) => a.slug === s)) : all
  const Name = section.heading ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="portraits">
        {people.map((p) => (
          <li key={p.id} className="card">
            <Photo image={{ ...p.image, alt: '' }} />
            <div className="card__text">
              <Name>
                <A href={`/academicienii-nasaudeni/${p.slug}`}>{p.name}</A>
              </Name>
              <p className="small">
                {nb(p.field)}, <span className="nowrap">{p.years}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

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
