import React from 'react'

import { getArticles, type Article, type Img, type LinkItem, type Text } from '@/components/site/content'
import {
  A,
  Button,
  formatDate,
  Missing,
  nb,
  Paragraphs,
  Petal,
  Photo,
  Rich,
  Section,
  type Art,
  type Common,
} from '@/components/site/ui'

/** What people come for most, right under the opening photo. */
export const Facts: React.FC<{
  items: { title: string; text: string; link?: LinkItem; missing?: string }[]
}> = ({ items }) => (
  <section className="section" aria-label="Pe scurt">
    <div className="wrap columns">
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
    text: Text
    image?: Img
    caption?: string
    /** The picture is a poster or a cover: show it whole. */
    poster?: boolean
    links?: LinkItem[]
    missing?: string
  }
> = ({ id, tint, heading, text, image, caption, poster, links = [], missing }) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className={image ? `wrap split${poster ? ' split--poster' : ''}` : 'wrap'}>
      <div className="prose">
        {heading && <h2 className="heading">{nb(heading)}</h2>}
        <Paragraphs text={text} />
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
        <figure className={poster ? 'figure figure--poster' : 'figure'}>
          <Photo image={image} sizes="(max-width: 900px) 100vw, 640px" />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)

/** A name with the petal of its art, one sentence and a link. */
export const Petals: React.FC<
  Common & {
    items: { id?: string; art: Art; title: string; meta?: string; text: string; links?: LinkItem[] }[]
    link?: LinkItem
    missing?: string
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="petals">
      {items.map((p) => (
        <li key={p.title} id={p.id}>
          <Petal art={p.art} />
          <div>
            <h3>{nb(p.title)}</h3>
            {p.meta && <p className="meta">{nb(p.meta)}</p>}
            <p>
              <Rich text={p.text} />
            </p>
            {p.links?.map((l) => (
              <p key={l.href}>
                <A href={l.href}>{nb(l.label)}</A>
              </p>
            ))}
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
          <dt>{nb(k)}</dt>
          <dd>
            <Rich text={v} />
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

/** Dated documents or links, one per line. Without `href` the document is still to be supplied. */
export const Docs: React.FC<
  Common & { items: (Omit<LinkItem, 'href'> & { href?: string; date?: string })[]; missing?: string; link?: LinkItem }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="docs">
      {items.map((d) => (
        <li key={`${d.date}${d.label}`}>
          {d.date && <span className="docs__date">{d.date}</span>}
          <span>
            {d.href ? <A href={d.href}>{nb(d.label)}</A> : nb(d.label)}
            {d.note && <span className="docs__note">{nb(d.note)}</span>}
          </span>
        </li>
      ))}
    </ul>
  </Section>
)

/** Issue numbers of the magazine, each one a PDF. */
export const Issues: React.FC<Common & { items: LinkItem[]; missing?: string }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <ul className="issues">
      {items.map((d) => (
        <li key={d.href}>
          <a href={d.href} rel="noopener">
            <span className="sr-only">Numărul </span>
            {d.label}
            <span className="sr-only"> (PDF, pe culturatecuci.ro)</span>
          </a>
        </li>
      ))}
    </ul>
  </Section>
)

const target = (a: Article) => (a.body ? `/articole/${a.slug}` : (a.href ?? a.source))

/** The newest articles as cards (`cards`), then the older ones as a list unless `short`. */
export const Articles = async ({
  cards = 6,
  short,
  ...section
}: Common & { cards?: number; short?: boolean; link?: LinkItem }) => {
  const all = await getArticles()
  const older = all.slice(cards)
  return (
    <Section {...section}>
      <ul className="cards">
        {all.slice(0, cards).map((a) => (
          <li key={a.slug} className="card">
            <div className="card__picture">
              {a.image ? (
                <Photo image={a.image} sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 420px" />
              ) : (
                <div className="tile">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/sigla.svg" alt="" width="1216" height="896" loading="lazy" />
                </div>
              )}
            </div>
            <div className="card__text">
              <p className="meta">
                {a.category}, <time dateTime={a.date}>{formatDate(a.date)}</time>
              </p>
              <h3>
                <A href={target(a)}>{nb(a.title)}</A>
              </h3>
              {a.summary && <p>{nb(a.summary)}</p>}
            </div>
          </li>
        ))}
      </ul>
      {!short && older.length > 0 && (
        <>
          <h2 className="heading heading--next">Articole mai vechi</h2>
          <ul className="docs">
            {older.map((a) => (
              <li key={a.slug}>
                <span className="docs__date">{formatDate(a.date)}</span>
                <span>
                  <A href={target(a)}>{nb(a.title)}</A>
                  <span className="docs__note">{a.category}</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  )
}
