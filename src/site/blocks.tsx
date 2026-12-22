import React from 'react'

import { getYears } from './data'
import type { Entry, Img, LinkItem, Picture } from './types'
import { A, Paras, Photo, Rich } from './ui'

const Links: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
  links?.length ? (
    <p className="actions">
      {links.map((l, i) => (
        <A className={i === 0 ? 'btn' : 'btn btn-line'} href={l.href} key={l.href}>
          {l.label}
        </A>
      ))}
    </p>
  ) : null

const Head: React.FC<{ title?: string; intro?: string }> = ({ title, intro }) =>
  title ? (
    <div className="section-head">
      <h2>{title}</h2>
      {intro && (
        <p>
          <Rich text={intro} />
        </p>
      )}
    </div>
  ) : null

const List: React.FC<{ items?: string[] }> = ({ items }) =>
  items ? (
    <ul>
      {items.map((t) => (
        <li key={t}>
          <Rich text={t} />
        </li>
      ))}
    </ul>
  ) : null

const Figure: React.FC<Picture & { sizes?: string }> = ({ image, caption, sizes }) => (
  <figure>
    <Photo img={image} sizes={sizes} />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
)

export function HomeHero(p: { title: string; lead: string; image: Img; links: LinkItem[] }) {
  return (
    <section className="hero">
      <Photo eager img={p.image} />
      <div className="hero-text">
        <div className="wrap">
          <h1>{p.title}</h1>
          <div>
            <p className="lead">
              <Rich text={p.lead} />
            </p>
            <Links links={p.links} />
          </div>
        </div>
      </div>
    </section>
  )
}

export function PageHead(p: {
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
  parent?: LinkItem
}) {
  return (
    <div className={`wrap page-head${p.image ? ' with-photo' : ''}`}>
      <div>
        <nav aria-label="Fir de navigare" className="crumbs">
          <A href="/">Acasă</A> <span aria-hidden="true">/</span>{' '}
          {p.parent && (
            <>
              <A href={p.parent.href}>{p.parent.label}</A> <span aria-hidden="true">/</span>{' '}
            </>
          )}
          <span aria-current="page">{p.title}</span>
        </nav>
        <h1>{p.title}</h1>
        {p.lead && (
          <p className="lead">
            <Rich text={p.lead} />
          </p>
        )}
        <Links links={p.links} />
      </div>
      {p.image && (
        <figure>
          <Photo eager img={p.image} sizes="(min-width: 60rem) 45vw, 100vw" />
          {p.caption && <figcaption>{p.caption}</figcaption>}
        </figure>
      )}
    </div>
  )
}

export function Prose(p: {
  title?: string
  text?: string[]
  list?: string[]
  after?: string[]
  id?: string
  links?: LinkItem[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head title={p.title} />
      <div className="prose">
        <Paras items={p.text} />
        <List items={p.list} />
        <Paras items={p.after} />
      </div>
      <Links links={p.links} />
    </section>
  )
}

/** Photo beside text. `dark` puts it on the page's one dark band. */
export function Split(p: {
  title: string
  text?: string[]
  list?: string[]
  after?: string[]
  image: Img
  caption?: string
  links?: LinkItem[]
  flip?: boolean
  dark?: boolean
  id?: string
}) {
  const body = (
    <div className={`wrap split${p.flip ? ' flip' : ''}`}>
      <Figure caption={p.caption} image={p.image} sizes="(min-width: 60rem) 50vw, 100vw" />
      <div>
        <h2>{p.title}</h2>
        <div className="prose">
          <Paras items={p.text} />
          <List items={p.list} />
          <Paras items={p.after} />
        </div>
        <Links links={p.links} />
      </div>
    </div>
  )
  return (
    <section className={p.dark ? 'band' : undefined} id={p.id}>
      {body}
    </section>
  )
}

/** The one card of the site: optional picture, title, text, one link over all of it. */
export function Cards(p: {
  title?: string
  intro?: string
  id?: string
  items: { title: string; text: string[]; when?: string; href?: string; image?: Img; fit?: 'poster' }[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="cards" data-count={p.items.length}>
        {p.items.map((i) => {
          const H = p.title ? 'h3' : 'h2'
          return (
            <li className={`card${i.fit ? ' card-poster' : ''}`} key={i.title}>
              {i.image && (
                <Photo img={{ ...i.image, alt: '' }} sizes="(min-width: 60rem) 400px, 100vw" />
              )}
              <div>
                <H>{i.href ? <A href={i.href}>{i.title}</A> : i.title}</H>
                {i.when && <p className="when">{i.when}</p>}
                <Paras items={i.text} />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** `small` is for pictures published only as thumbnails: they stay near their own size. */
export function Gallery(p: { title?: string; intro?: string; images: Picture[]; small?: boolean }) {
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <div className={`gallery${p.small ? ' gallery-small' : ''}`} data-count={p.images.length}>
        {p.images.map((i) => (
          <Figure {...i} key={i.image.id} sizes="(min-width: 60rem) 33vw, 100vw" />
        ))}
      </div>
    </section>
  )
}

/** Posters are shown whole; each opens at full size. */
export function Posters(p: { title?: string; intro?: string; images: Picture[] }) {
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <div className="posters">
        {p.images.map((i) => (
          <figure key={i.image.id}>
            <a href={i.image.url}>
              <Photo img={i.image} sizes="(min-width: 60rem) 33vw, 100vw" />
            </a>
            {i.caption && <figcaption>{i.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  )
}

/** Films on YouTube, each behind the association's own title picture. */
export function Films(p: {
  title: string
  intro?: string
  id?: string
  items: { title: string; text?: string; href: string; image: Img }[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="films">
        {p.items.map((f) => (
          <li key={f.href}>
            <Photo img={{ ...f.image, alt: '' }} />
            <div>
              <h3>
                <A href={f.href}>{f.title}</A>
              </h3>
              {f.text && <p>{f.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Timeline(p: {
  title: string
  intro?: string
  id?: string
  items: { year: string; text: string }[]
  links?: LinkItem[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ol className="timeline">
        {p.items.map((i) => (
          <li key={i.year + i.text}>
            <strong>{i.year}</strong>
            <p>
              <Rich text={i.text} />
            </p>
          </li>
        ))}
      </ol>
      <Links links={p.links} />
    </section>
  )
}

export function Facts(p: { title: string; id?: string; items: { label: string; value: string }[] }) {
  return (
    <section className="wrap" id={p.id}>
      <Head title={p.title} />
      <dl className="facts">
        {p.items.map((i) => (
          <div key={i.label}>
            <dt>{i.label}</dt>
            <dd>
              <Rich text={i.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** Something the association still has to supply, impossible to mistake for content. */
export function Placeholder(p: { text: string }) {
  return (
    <div className="wrap todo-wrap">
      <p className="todo">
        <strong>De completat de asociație:</strong> <Rich text={p.text} />
      </p>
    </div>
  )
}

export function LinkGroups(p: {
  title?: string
  groups: { title: string; links: LinkItem[] }[]
}) {
  return (
    <section className="wrap">
      <Head title={p.title} />
      <div className="link-groups">
        {p.groups.map((g) => (
          <div key={g.title}>
            <h2>{g.title}</h2>
            <ul>
              {g.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                  {l.note && <span>{l.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

/** Knights and ladies of the legend; each opens to the full text. */
export function Characters(p: {
  title: string
  intro?: string
  items: { name: string; shield?: string; text: string[] }[]
}) {
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <div className="characters">
        {p.items.map((c) => (
          <details key={c.name}>
            <summary>
              {c.shield ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="shield" height={207} loading="lazy" src={c.shield} width={120} />
              ) : (
                <span aria-hidden="true" className="shield" />
              )}
              <h3>{c.name}</h3>
            </summary>
            <div className="prose">
              <Paras items={c.text} />
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

/** Every year of the chronicle, on the shape of the association's shield. */
export async function Years(p: { title: string; intro?: string }) {
  const years = await getYears()
  return (
    <section className="wrap" id="ani">
      <Head intro={p.intro} title={p.title} />
      <ul className="years">
        {[...years].reverse().map((y) => (
          <li key={y.id}>
            <A href={`/evenimente/${y.id}`}>
              <span className="sr-only">Anno </span>
              {y.id}
            </A>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The chronicles up to 2009 name the months in the old Romanian way. */
const OLD_MONTHS: Record<string, string> = {
  Gerar: 'ianuarie',
  Făurar: 'februarie',
  Mărțișor: 'martie',
  Prier: 'aprilie',
  Florar: 'mai',
  Cireșar: 'iunie',
  Cuptor: 'iulie',
  Gustar: 'august',
  Răpciune: 'septembrie',
  Brumărel: 'octombrie',
  Brumar: 'noiembrie',
  Undrea: 'decembrie',
}

export function Entries({ items }: { items: Entry[] }) {
  return (
    <ol className="entries">
      {items.map((e, i) => {
        const months = Object.keys(OLD_MONTHS).filter((m) => new RegExp(`${m}(?!\\p{L})`, 'u').test(e.when))
        months.sort((a, b) => e.when.indexOf(a) - e.when.indexOf(b))
        return (
          <li key={i}>
            <p className="when">
              {e.when}
              {months.length > 0 && <span> ({months.map((m) => OLD_MONTHS[m]).join(', ')})</span>}
            </p>
            <p>
              {e.place && <strong>{e.place}. </strong>}
              <Rich text={e.text} />
            </p>
          </li>
        )
      })}
    </ol>
  )
}
