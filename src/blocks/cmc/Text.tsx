import React from 'react'

import { getPeople, type Img, type LinkItem } from '@/components/cmc/content'
import { A, Button, Missing, nb, Photo, Rich, Section, type Common } from '@/components/cmc/ui'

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
  Common & { items: { title: string; meta?: string; text: string; link?: LinkItem }[] }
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
  Common & { items: [string, string][]; missing?: string; link?: LinkItem }
> = ({ items, ...section }) => (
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
  </Section>
)

export const Courses: React.FC<
  Common & { groups: { title: string; price: string; items: string[] }[]; missing?: string }
> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="columns columns--ruled">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <p className="price">{g.price}</p>
          <ul>
            {g.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

export const Articles: React.FC<
  Common & {
    items: { id: string; title: string; meta: string; paragraphs: string[]; link: LinkItem }[]
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns columns--two">
      {items.map((a) => (
        <article key={a.id} id={a.id}>
          <h3>{nb(a.title)}</h3>
          <p className="card__meta">{a.meta}</p>
          {a.paragraphs.map((p) => (
            <p key={p}>{nb(p)}</p>
          ))}
          <p>
            <A href={a.link.href}>{a.link.label}</A>
          </p>
        </article>
      ))}
    </div>
  </Section>
)

export const Gallery: React.FC<
  Common & { images: { image: Img; caption: string }[]; missing?: string }
> = ({ images, ...section }) => (
  <Section {...section}>
    <div className="gallery">
      {images.map(({ image, caption }) => (
        <figure key={image.id} className="figure">
          <Photo image={image} crop={1.5} sizes="(max-width: 700px) 100vw, 620px" />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)

export const People = async (section: Common & { missing?: string }) => (
  <Section {...section}>
    <ul className="people">
      {(await getPeople()).map((p) => (
        <li key={p.id}>
          <Photo image={p.image} />
          <h2>{p.name}</h2>
          <p>{p.role}</p>
        </li>
      ))}
    </ul>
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
