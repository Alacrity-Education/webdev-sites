import React from 'react'

import type { Club, Img, LinkItem } from '@/components/ccs/content'
import { A, Card, Missing, Photo, Rich, Section } from '@/components/ccs/ui'

type Common = { heading?: string; lead?: string; tint?: boolean; id?: string }

export const Prose: React.FC<Common & { paragraphs: string[]; image?: Img; link?: LinkItem }> = ({
  heading,
  paragraphs,
  image,
  link,
  tint,
}) => {
  const text = paragraphs.map((p) => (
    <p key={p}>
      <Rich text={p} />
    </p>
  ))
  if (!image)
    return (
      <Section heading={heading} link={link} tint={tint}>
        <div className="prose">{text}</div>
      </Section>
    )
  return (
    <section className={tint ? 'section section--tint' : 'section'}>
      <div className="wrap split">
        <div className="prose">
          {heading && <h2 className="heading">{heading}</h2>}
          {text}
          {link && (
            <p className="more">
              <A href={link.href} className="button button--line">
                {link.label}
              </A>
            </p>
          )}
        </div>
        <Photo
          image={image}
          crop={16 / 9}
          sizes="(max-width: 900px) 100vw, 620px"
          className="rounded"
        />
      </div>
    </section>
  )
}

export const Callout: React.FC<{
  heading: string
  text: string
  links: LinkItem[]
  placeholder?: string
}> = ({ heading, text, links, placeholder }) => (
  <Section>
    <div className="box">
      <h2>{heading}</h2>
      <p>{text}</p>
      {placeholder && <Missing>{placeholder}</Missing>}
      <p className="buttons">
        {links.map((l, i) => (
          <A key={l.href} href={l.href} className={i ? 'button button--line' : 'button'}>
            {l.label}
          </A>
        ))}
      </p>
    </div>
  </Section>
)

/** Short facts as cards without a picture. */
export const TextCards: React.FC<
  Common & { items: { name: string; what: string; note?: string }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((f) => (
        <Card key={f.name} title={f.name}>
          <p>{f.what}</p>
          {f.note && <p className="small">{f.note}</p>}
        </Card>
      ))}
    </ul>
  </Section>
)

export const Names: React.FC<Common & { items: string[]; source?: LinkItem }> = ({
  items,
  source,
  ...section
}) => (
  <Section {...section} link={source}>
    <ul className="bullets">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </Section>
)

/** Two columns: a year, date or subject, and what belongs to it. */
const RowList: React.FC<{ items: [string, React.ReactNode][] }> = ({ items }) => (
  <ul className="rows">
    {items.map(([k, v]) => (
      <li key={k}>
        <strong>{k}</strong>
        <span>{v}</span>
      </li>
    ))}
  </ul>
)

export const Rows: React.FC<Common & { items: [string, string][]; placeholder?: string }> = ({
  items,
  placeholder,
  ...section
}) => (
  <Section {...section}>
    {placeholder && <Missing>{placeholder}</Missing>}
    <RowList items={items} />
  </Section>
)

export const People: React.FC<
  Common & { groups: { title: string; names: string[]; note?: string }[] }
> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {g.note && <p className="small">{g.note}</p>}
        </div>
      ))}
    </div>
  </Section>
)

/** Links to documents, in groups. */
export const Docs: React.FC<Common & { groups: { title?: string; items: LinkItem[] }[] }> = ({
  groups,
  ...section
}) => (
  <Section {...section}>
    <div className="columns">
      {groups.map((g, i) => (
        <div key={g.title ?? i}>
          {g.title && <h3>{g.title}</h3>}
          <ul>
            {g.items.map((d) => (
              <li key={d.href + d.label}>
                <A href={d.href}>{d.label}</A>
                {d.note && <span className="small">{d.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

export const Courses: React.FC<{
  heading: string
  items: { club: Club; what: string }[]
  aside: { title: string; items: string[]; link: LinkItem; note?: string }
  placeholder?: string
}> = ({ heading, items, aside, placeholder }) => (
  <section className="section">
    <div className="wrap with-aside">
      <div>
        <h2 className="heading">{heading}</h2>
        <RowList
          items={items.map(({ club, what }) => [
            what,
            <A key={club.slug} href={`/cluburi/${club.slug}`}>
              {club.name}
            </A>,
          ])}
        />
        {placeholder && <Missing>{placeholder}</Missing>}
      </div>
      <aside className="box">
        <h2>{aside.title}</h2>
        <ul className="bullets bullets--one">
          {aside.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p>
          <A href={aside.link.href} className="button">
            {aside.link.label}
          </A>
        </p>
        {aside.note && (
          <p className="small">
            <Rich text={aside.note} />
          </p>
        )}
      </aside>
    </div>
  </section>
)
