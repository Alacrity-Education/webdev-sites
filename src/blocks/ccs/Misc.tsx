import Link from 'next/link'
import React from 'react'

import type { Club, Img, LinkItem } from '@/components/ccs/content'
import type { GlyphName } from '@/components/ccs/glyphs'
import { A, Glyph, Missing, Photo, Rich } from '@/components/ccs/ui'

export const PhotoStory: React.FC<{
  image: Img
  heading: string
  text: string[]
  link?: LinkItem
}> = ({ image, heading, text, link }) => (
  <section className="photo-story">
    <Photo image={image} />
    <div className="wrap">
      <div className="photo-story__card">
        <h2>{heading}</h2>
        {text.map((t) => (
          <p key={t}>
            <Rich text={t} />
          </p>
        ))}
        {link && (
          <p className="more">
            <A href={link.href}>{link.label}</A>
          </p>
        )}
      </div>
    </div>
  </section>
)

export const Prose: React.FC<{ heading?: string; paragraphs: string[]; image?: Img }> = ({
  heading,
  paragraphs,
  image,
}) => (
  <section className={`section wrap prose-block${image ? ' prose-block--image' : ''}`}>
    <div>
      {heading && <h2 className="display">{heading}</h2>}
      {paragraphs.map((p) => (
        <p key={p}>
          <Rich text={p} />
        </p>
      ))}
    </div>
    {image && <Photo image={image} sizes="(max-width: 900px) 100vw, 560px" />}
  </section>
)

export const Callout: React.FC<{
  heading: string
  text: string
  links: LinkItem[]
  placeholder?: string
}> = ({ heading, text, links, placeholder }) => (
  <section className="callout">
    <div className="wrap callout__grid">
      <div>
        <h2 className="display">{heading}</h2>
        <p>{text}</p>
        {placeholder && <Missing>{placeholder}</Missing>}
      </div>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <A href={l.href} className="button button--big button--yellow">
              {l.label}
            </A>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export const Festivals: React.FC<{
  heading: string
  lead?: string
  items: { name: string; what: string; glyph: GlyphName; note?: string }[]
}> = ({ heading, lead, items }) => (
  <section className="section festivals">
    <div className="wrap">
      <h2 className="display">{heading}</h2>
      {lead && <p className="lead">{lead}</p>}
      <ul>
        {items.map((f) => (
          <li key={f.name}>
            <Glyph name={f.glyph} />
            <h3>{f.name}</h3>
            <p>{f.what}</p>
            {f.note && <p className="small">{f.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export const NameCloud: React.FC<{
  heading: string
  lead?: string
  items: string[]
  source?: LinkItem
}> = ({ heading, lead, items, source }) => (
  <section className="section wrap name-cloud">
    <h2 className="display">{heading}</h2>
    {lead && <p className="lead">{lead}</p>}
    <ul>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
    {source && (
      <p className="more">
        <A href={source.href}>{source.label}</A>
      </p>
    )}
  </section>
)

export const Timeline: React.FC<{ heading: string; items: [string, string][] }> = ({
  heading,
  items,
}) => (
  <section className="section band-mist">
    <div className="wrap">
      <h2 className="display">{heading}</h2>
      <ol className="years">
        {items.map(([year, text]) => (
          <li key={year}>
            <strong>{year}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

export const People: React.FC<{
  heading: string
  lead?: string
  groups: { title: string; names: string[]; note?: string }[]
}> = ({ heading, lead, groups }) => (
  <section className="section wrap people">
    <h2 className="display">{heading}</h2>
    {lead && <p className="lead">{lead}</p>}
    <div className="people__groups">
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
  </section>
)

export const Steps: React.FC<{
  heading: string
  lead?: string
  items: { when: string; what: string }[]
  placeholder?: string
}> = ({ heading, lead, items, placeholder }) => (
  <section className="section wrap steps">
    <h2 className="display">{heading}</h2>
    {lead && <p className="lead">{lead}</p>}
    {placeholder && <Missing>{placeholder}</Missing>}
    <ol>
      {items.map((s) => (
        <li key={s.when}>
          <strong>{s.when}</strong>
          <span>{s.what}</span>
        </li>
      ))}
    </ol>
  </section>
)

export const Docs: React.FC<{
  heading: string
  lead?: string
  groups: { title: string; items: LinkItem[] }[]
}> = ({ heading, lead, groups }) => (
  <section className="section wrap docs">
    <h2 className="display">{heading}</h2>
    {lead && <p>{lead}</p>}
    <div className="docs__groups">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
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
  </section>
)

export const Courses: React.FC<{
  heading: string
  items: { club: Club; what: string }[]
  aside: { title: string; items: string[]; link: LinkItem; note?: string }
  placeholder?: string
}> = ({ heading, items, aside, placeholder }) => (
  <section className="section wrap courses">
    <div>
      <h2 className="display">{heading}</h2>
      <ul className="courses__list">
        {items.map(({ club, what }) => (
          <li key={club.slug}>
            <Glyph name={club.glyph} />
            <strong>{what}</strong>
            <Link href={`/cluburi/${club.slug}`}>{club.name}</Link>
          </li>
        ))}
      </ul>
      {placeholder && <Missing>{placeholder}</Missing>}
    </div>
    <aside>
      <h2>{aside.title}</h2>
      <ul>
        {aside.items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <A href={aside.link.href} className="button button--big button--yellow">
        {aside.link.label}
      </A>
      {aside.note && (
        <p className="small">
          <Rich text={aside.note} />
        </p>
      )}
    </aside>
  </section>
)
