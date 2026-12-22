import Link from 'next/link'
import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'
import { Actions, Section, SmartLink, Todo, type Action, type SectionProps } from './shared'

/** Home page opening: one photograph on the black of its own stage, a title, two buttons. */
export const Hero: React.FC<{ title: string; lead: string; image: PhotoDoc; links?: Action[] }> = ({
  title,
  lead,
  image,
  links,
}) => (
  <section className="hero">
    <Photo media={image} sizes="(min-width: 64rem) 62rem, 100vw" eager />
    <div className="wrap">
      <h1>
        {/* One sentence per line. */}
        {title.split(/(?<=\.) /).map((s) => (
          <span key={s}>{s} </span>
        ))}
      </h1>
      <p className="lead">{lead}</p>
      <Actions links={links} />
    </div>
  </section>
)

/** Opening of every inner page. */
export const PageHead: React.FC<{
  title: string
  lead?: string
  image?: PhotoDoc
  links?: Action[]
}> = ({ title, lead, image, links }) => (
  <header className={image ? 'wrap page-head has-image' : 'wrap page-head'}>
    <div>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      <Actions links={links} />
    </div>
    {image && <Photo media={image} sizes="(min-width: 64rem) 34rem, 100vw" eager />}
  </header>
)

/** One thing everybody must know now, for example which entrance is open. */
export const Notice: React.FC<{ title: string; text: string; links?: Action[] }> = ({
  title,
  text,
  links,
}) => (
  <aside className="notice" aria-label="Anunț">
    <div className="wrap">
      <p>
        <strong>{title}</strong> {text} {links?.map((l) => <SmartLink key={l.href} {...l} />)}
      </p>
    </div>
  </aside>
)

type CardData = {
  title: string
  text?: string
  meta?: string
  href?: string
  image?: PhotoDoc
  /** Posters are shown whole, photographs are cropped to one shape. */
  poster?: boolean
}

/** The site's one card. With `href`, all of it is the link. */
export const Cards: React.FC<
  SectionProps & { cards: CardData[]; layout?: 'five'; links?: Action[]; todo?: string }
> = ({ cards, layout, links, todo, ...section }) => (
  <Section {...section}>
    <ul className={layout === 'five' ? 'cards is-five' : 'cards'}>
      {cards.map((c) => (
        <li key={c.title} className={c.href ? 'card is-link' : 'card'}>
          {c.image && (
            <Photo
              media={c.image}
              sizes="(min-width: 64rem) 38rem, (min-width: 40rem) 50vw, 100vw"
              decorative={!c.poster}
              className={c.poster ? 'card-image is-poster' : 'card-image'}
            />
          )}
          <div className="card-text">
            <h3>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h3>
            {c.meta && <p className="meta">{c.meta}</p>}
            {c.text && <p>{c.text}</p>}
          </div>
        </li>
      ))}
    </ul>
    <Todo>{todo}</Todo>
    <Actions links={links} />
  </Section>
)

/** Heading and text, optionally with a list, a picture, a marked gap. */
export const Prose: React.FC<
  SectionProps & {
    paragraphs?: string[]
    list?: string[]
    image?: PhotoDoc
    caption?: string
    todo?: string
    links?: Action[]
  }
> = ({ paragraphs = [], list, image, caption, todo, links, ...section }) => (
  <Section {...section}>
    <div className={image ? 'with-photo' : undefined}>
      <div className="text">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        )}
        <Todo>{todo}</Todo>
        <Actions links={links} />
      </div>
      {image && (
        <figure>
          <Photo media={image} sizes="(min-width: 64rem) 34rem, 100vw" />
          {caption && <figcaption className="meta">{caption}</figcaption>}
        </figure>
      )}
    </div>
  </Section>
)

/** What on the left, when / where / how much on the right. */
export const Rows: React.FC<
  SectionProps & {
    status?: string
    rows: { label: string; note?: string; value: string; href?: string; valueNote?: string }[]
    todo?: string
    links?: Action[]
  }
> = ({ status, rows, todo, links, ...section }) => (
  <Section {...section}>
    {status && <p className="status">{status}</p>}
    <dl className="rows">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>
            {r.label}
            {r.note && <small>{r.note}</small>}
          </dt>
          <dd>
            {r.href ? <SmartLink label={r.value} href={r.href} /> : r.value}
            {r.valueNote && <small>{r.valueNote}</small>}
          </dd>
        </div>
      ))}
    </dl>
    <Todo>{todo}</Todo>
    <Actions links={links} />
  </Section>
)

/** Two or three short lists or texts side by side. */
export const Lists: React.FC<
  SectionProps & { lists: { title: string; text?: string; items?: string[]; note?: string }[]; links?: Action[] }
> = ({ lists, links, ...section }) => (
  <Section {...section}>
    <div className="lists">
      {lists.map((l) => (
        <div key={l.title}>
          <h3>{l.title}</h3>
          {l.text && <p>{l.text}</p>}
          {l.items && (
            <ul className="bullets">
              {l.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          )}
          {l.note && <p className="meta">{l.note}</p>}
        </div>
      ))}
    </div>
    <Actions links={links} />
  </Section>
)

/** Official documents, all on the school's own website. */
export const Files: React.FC<
  SectionProps & {
    groups: { title?: string; files: Action[] }[]
    todo?: string
    links?: Action[]
  }
> = ({ groups, todo, links, ...section }) => (
  <Section {...section}>
    {groups.map((g, i) => (
      <div key={g.title ?? i} className="files">
        {g.title && <h3>{g.title}</h3>}
        <ul>
          {g.files.map((f) => (
            <li key={f.href}>
              <SmartLink label={f.label} href={f.href} />
              {f.note && <small>{f.note}</small>}
            </li>
          ))}
        </ul>
      </div>
    ))}
    <Todo>{todo}</Todo>
    <Actions links={links} />
  </Section>
)

/** Pictures in one shape, each with its caption. */
export const Gallery: React.FC<
  SectionProps & { images: { image: PhotoDoc; caption: string }[]; links?: Action[] }
> = ({ images, links, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {images.map(({ image, caption }) => (
        <li key={image.id}>
          <figure>
            <Photo media={image} sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 50vw, 100vw" />
            <figcaption className="meta">{caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <Actions links={links} />
  </Section>
)

/** The school anthem, played from the school's own website. */
export const Anthem: React.FC<SectionProps & { src: string; credits: string; todo?: string }> = ({
  src,
  credits,
  todo,
  ...section
}) => (
  <Section {...section}>
    <div className="text">
      <p>{credits}</p>
      <audio controls preload="none" src={src} aria-label="Imnul liceului" />
      <Todo>{todo}</Todo>
    </div>
  </Section>
)

/** The way on from every page. The only place where the emblem is used large. */
export const Closing: React.FC<{ title: string; text?: string; links: Action[] }> = ({
  title,
  text,
  links,
}) => (
  <section className="closing">
    <div className="wrap">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      <Actions links={links} />
    </div>
  </section>
)
