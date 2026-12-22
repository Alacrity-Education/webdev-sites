import React from 'react'

import { getArchive, getArticles } from './data'
import { formatDate } from './dates'
import { Activities, type Activity, Until } from './live'
import type { ArticleDoc, BodyItem, Img, LinkItem } from './types'
import { A, Body, Edelweiss, Photo, Rich } from './ui'

const Section: React.FC<{
  id?: string
  title?: string
  intro?: string
  tint?: boolean
  className?: string
  children?: React.ReactNode
}> = ({ id, title, intro, tint, className = '', children }) => (
  <section className={`section ${tint ? 'tint' : ''} ${className}`} id={id}>
    <div className="wrap">
      {title && (
        <h2>
          <Rich text={title} />
        </h2>
      )}
      {intro && (
        <p className="intro">
          <Rich text={intro} />
        </p>
      )}
      {children}
    </div>
  </section>
)

const Actions: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
  links?.length ? (
    <p className="actions">
      {links.map((l, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={l.href} key={l.href + l.label}>
          {l.label}
        </A>
      ))}
    </p>
  ) : null

export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  links: LinkItem[]
}> = ({ title, lead, image, links }) => (
  <section className="hero">
    <Photo eager img={image} sizes="(max-aspect-ratio: 4/3) 130vh, 100vw" />
    <div className="wrap">
      <div className="hero-text">
        <h1>{title}</h1>
        <p>
          <Rich text={lead} />
        </p>
        <Actions links={links} />
      </div>
    </div>
  </section>
)

/** The visitors' usual errands, straight under the photograph. */
export const Tasks: React.FC<{ items: { title: string; text: string; href: string }[] }> = ({
  items,
}) => (
  <Section className="tasks-section">
    <h2 className="sr-only">Pe scurt</h2>
    <ul className="tasks">
      {items.map((t) => (
        <li key={t.href}>
          <A href={t.href}>{t.title}</A>
          <p>
            <Rich text={t.text} />
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** One dated announcement. After `until` it says that the event has passed. */
export const Notice: React.FC<{
  until: string
  title: string
  text: string
  after: string
  href: string
  link: string
}> = ({ until, title, text, after, href, link }) => (
  <Section className="notice-section">
    <div className="notice">
      <div>
        <h2>{title}</h2>
        <p>
          <Until after={<Rich text={after} />} before={<Rich text={text} />} until={until} />
        </p>
      </div>
      <A className="btn btn-light" href={href}>
        {link}
      </A>
    </div>
  </Section>
)

export const PageHead: React.FC<{
  title: string
  lead?: string
  image?: Img
  toc?: LinkItem[]
}> = ({ title, lead, image, toc }) => (
  <header className={`page-head ${image ? 'has-image' : ''}`}>
    <div className="wrap">
      <div>
        <Edelweiss />
        <h1>{title}</h1>
        {lead && (
          <p className="lead">
            <Rich text={lead} />
          </p>
        )}
        {toc && (
          <nav aria-label="Pe această pagină" className="toc">
            {toc.map((l) => (
              <A href={l.href} key={l.href}>
                {l.label}
              </A>
            ))}
          </nav>
        )}
      </div>
      {image && (
        <figure>
          <Photo eager img={image} />
          {image.credit && <figcaption>{image.credit}</figcaption>}
        </figure>
      )}
    </div>
  </header>
)

export const Prose: React.FC<{
  id?: string
  title?: string
  body: BodyItem[]
  links?: LinkItem[]
  tint?: boolean
}> = ({ id, title, body, links, tint }) => (
  <Section id={id} tint={tint} title={title}>
    <div className="prose">
      <Body items={body} />
    </div>
    <Actions links={links} />
  </Section>
)

export const Steps: React.FC<{
  id?: string
  title: string
  intro?: string
  steps: { title: string; text: string }[]
  links?: LinkItem[]
}> = ({ id, title, intro, steps, links }) => (
  <Section id={id} intro={intro} title={title}>
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>
            <Rich text={s.text} />
          </p>
        </li>
      ))}
    </ol>
    <Actions links={links} />
  </Section>
)

/** Rows stack on phones, each cell under its column's name. */
export const Table: React.FC<{
  id?: string
  title: string
  intro?: string
  head: string[]
  rows: string[][]
  note?: string
  tint?: boolean
}> = ({ id, title, intro, head, rows, note, tint }) => (
  <Section id={id} intro={intro} tint={tint} title={title}>
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.join()}>
            {r.map((c, i) =>
              i ? (
                <td data-label={head[i]} key={i}>
                  <Rich text={c} />
                </td>
              ) : (
                <th key={i} scope="row">
                  <Rich text={c} />
                </th>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="small">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

export const Facts: React.FC<{
  id?: string
  title: string
  items: { id?: string; label: string; value: string }[]
  note?: string
  tint?: boolean
}> = ({ id, title, items, note, tint }) => (
  <Section id={id} tint={tint} title={title}>
    <dl className="facts">
      {items.map((f) => (
        <div id={f.id} key={f.label}>
          <dt>{f.label}</dt>
          <dd>
            <Rich text={f.value} />
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="small">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

export const Split: React.FC<{
  id?: string
  title: string
  body: BodyItem[]
  image: Img
  links?: LinkItem[]
  flip?: boolean
  tint?: boolean
}> = ({ id, title, body, image, links, flip, tint }) => (
  <Section id={id} tint={tint}>
    <div className={`split ${flip ? 'flip' : ''}`}>
      <figure className={image.height > image.width ? 'portrait' : undefined}>
        <Photo img={image} />
        {image.credit && <figcaption>{image.credit}</figcaption>}
      </figure>
      <div>
        <h2>{title}</h2>
        <div className="prose">
          <Body items={body} />
        </div>
        <Actions links={links} />
      </div>
    </div>
  </Section>
)

type CardItem = { title: string; text: string; href: string; image?: Img; meta?: string }
const Card: React.FC<CardItem> = ({ title, text, href, image, meta }) => (
  <li className="card">
    {image && <Photo img={image} sizes="(min-width: 900px) 24rem, 100vw" />}
    <div>
      {meta && <p className="meta">{meta}</p>}
      <h3>
        <A href={href}>{title}</A>
      </h3>
      <p>
        <Rich text={text} />
      </p>
    </div>
  </li>
)

export const Cards: React.FC<{
  id?: string
  title: string
  intro?: string
  items: CardItem[]
  links?: LinkItem[]
  tint?: boolean
}> = ({ id, title, intro, items, links, tint }) => (
  <Section id={id} intro={intro} tint={tint} title={title}>
    <ul className="cards">
      {items.map((c) => (
        <Card key={c.title} {...c} />
      ))}
    </ul>
    <Actions links={links} />
  </Section>
)

const Rows: React.FC<{ items: ArticleDoc[] }> = ({ items }) => (
  <ul className="rows">
    {items.map((a) => (
      <li key={a.slug}>
        <span className="rows-date">{formatDate(a.date)}</span>
        <span>
          <A href={`/articole/${a.slug}`}>{a.title}</A>
          <small>
            <Rich text={a.excerpt} />
          </small>
        </span>
      </li>
    ))}
  </ul>
)

export const ArticleList = async ({
  id,
  title,
  intro,
  kind,
  limit,
  links,
  tint,
}: {
  id?: string
  title: string
  intro?: string
  kind: ArticleDoc['kind']
  limit?: number
  links?: LinkItem[]
  tint?: boolean
}) => {
  const items = (await getArticles()).filter((a) => a.kind === kind).slice(0, limit)
  return (
    <Section id={id} intro={intro} tint={tint} title={title}>
      <Rows items={items} />
      <Actions links={links} />
    </Section>
  )
}

/** Every article of the official website, by year, linked to the original. */
export const Archive = async () => {
  const years = await getArchive()
  return (
    <Section title="Pe ani">
      {years.map((y, i) => (
        <details className="year" key={y.year} open={i === 0}>
          <summary>
            {y.year}
            <span>
              {y.items.length} {y.items.length === 1 ? 'articol' : y.items.length < 20 ? 'articole' : 'de articole'}
            </span>
          </summary>
          <ul className="rows">
            {y.items.map((a) => (
              <li key={a.u}>
                <span className="rows-date">{formatDate(a.d)}</span>
                <A href={a.u}>{a.t}</A>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </Section>
  )
}

export const LinkGroups: React.FC<{
  id?: string
  title: string
  intro?: string
  groups: { title?: string; links: LinkItem[] }[]
  note?: string
  tint?: boolean
}> = ({ id, title, intro, groups, note, tint }) => (
  <Section id={id} intro={intro} tint={tint} title={title}>
    <div className="link-groups">
      {groups.map((g, i) => (
        <div key={g.title ?? i}>
          {g.title && <h3>{g.title}</h3>}
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
                {l.note && <small>{l.note}</small>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    {note && (
      <p className="small">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

/** Climbing routes: number or name, and the grade. */
export const Routes: React.FC<{
  id?: string
  title: string
  intro?: string
  items: string[][]
  note?: string
  image?: Img
  tint?: boolean
}> = ({ id, title, intro, items, note, image, tint }) => (
  <Section id={id} intro={intro} tint={tint} title={title}>
    <div className={image ? 'routes has-image' : 'routes'}>
      {image && (
        <figure>
          <a href={image.url} rel="noopener">
            <Photo img={image} sizes="(min-width: 900px) 40rem, 100vw" />
            <span className="sr-only">Deschide schița la dimensiunea întreagă</span>
          </a>
          {image.credit && <figcaption>{image.credit}</figcaption>}
        </figure>
      )}
      <ol>
        {items.map(([name, grade]) => (
          <li key={name}>
            <span>{name}</span>
            <strong>{grade}</strong>
          </li>
        ))}
      </ol>
    </div>
    {note && (
      <p className="small">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

export const Gallery: React.FC<{ id?: string; title?: string; images: Img[]; tint?: boolean }> = ({
  id,
  title,
  images,
  tint,
}) => (
  <Section id={id} tint={tint} title={title}>
    <ul className="gallery">
      {images.map((img) => (
        <li key={img.id}>
          <figure>
            <Photo img={img} sizes="(min-width: 900px) 24rem, 100vw" />
            <figcaption>{img.credit ?? img.alt}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)

export const ActivityList: React.FC<{
  id?: string
  title: string
  intro?: string
  items: Activity[]
  checked: string
  links?: LinkItem[]
  tint?: boolean
}> = ({ id, title, intro, items, checked, links, tint }) => (
  <Section id={id} intro={intro} tint={tint} title={title}>
    <Activities checked={checked} items={items} />
    <Actions links={links} />
  </Section>
)
