import React from 'react'

import { getEvents, getPlaces } from './data'
import { dayNumber, formatRange, monthName } from './dates'
import { weekLines } from './hours'
import { EventStatus, NextCleaning, OpenNow, Today } from './live'
import type { EventDoc, Img, LinkItem, Place } from './types'
import { A, Items, Paras, Photo, Rich, Tel } from './ui'

export const Links: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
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

export const Todo: React.FC<{ text: string }> = ({ text }) => (
  <p className="todo">
    <strong>De completat de bibliotecă:</strong> <Rich text={text} />
  </p>
)

export const Week: React.FC<{ place: Place }> = ({ place }) =>
  place.closed ? (
    <p>
      <strong>Închis publicului</strong>, {place.closed}
    </p>
  ) : (
    <ul className="week">
      {weekLines(place.week).map((l) => (
        <li key={l.days}>
          <span>{l.days}</span> <strong>{l.hours}</strong>
        </li>
      ))}
    </ul>
  )

/* ── Front page ─────────────────────────────────────────────────────────── */

export function HomeHero(p: { title: string; lead: string; caption: string; image: Img; links: LinkItem[] }) {
  return (
    <section className="hero">
      <figure>
        <Photo eager img={p.image} sizes="100vw" />
        <figcaption>{p.caption}</figcaption>
      </figure>
      <div className="hero-band">
        <div className="wrap">
          <h1>{p.title}</h1>
          <div>
            <p>{p.lead}</p>
            <Links links={p.links} />
          </div>
        </div>
      </div>
    </section>
  )
}

/** People need the open addresses first. */
const openFirst = (places: Place[]) =>
  [...places].sort((a, b) => Number(!!a.closed) - Number(!!b.closed))

/** Today's hours at every address, next to the things people come to the site for. */
export async function TodayAndTasks(p: {
  title: string
  note: string
  tasksTitle: string
  tasks: { label: string; href: string; text: string }[]
}) {
  const rows = openFirst(await getPlaces()).map(({ slug, name, about, week, closed }) => ({
    slug,
    name,
    about,
    week,
    closed,
  }))
  return (
    <div className="wrap today">
      <section>
        <h2>{p.title}</h2>
        <Today rows={rows} />
        <p className="small">
          <Rich text={p.note} />
        </p>
      </section>
      <section>
        <h2>{p.tasksTitle}</h2>
        <ul className="tasks">
          {p.tasks.map((t) => (
            <li key={t.href}>
              <A href={t.href}>{t.label}</A>
              <span>{t.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

const EventRow: React.FC<{ e: EventDoc }> = ({ e }) => (
  <li>
    <p className="agenda-date" aria-hidden="true">
      <strong>{dayNumber(e.start)}</strong>
      {monthName(e.start).slice(0, 3)}
    </p>
    <div>
      <h3>
        <A href={`/evenimente/${e.slug}`}>{e.title}</A>
      </h3>
      <p className="agenda-when">
        {formatRange(e.start, e.end)}
        {e.time && `, ${e.time}`}; {e.place} <EventStatus end={e.end} start={e.start} />
      </p>
      <p>{e.excerpt}</p>
    </div>
  </li>
)

export async function Events(p: {
  title: string
  intro?: string
  limit?: number
  links?: LinkItem[]
}) {
  const events = await getEvents()
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="agenda">
        {events.slice(0, p.limit ?? events.length).map((e) => (
          <EventRow e={e} key={e.slug} />
        ))}
      </ul>
      <Links links={p.links} />
    </section>
  )
}

/** The one card: photo, title, a sentence. */
export function Cards(p: {
  title: string
  intro?: string
  items: { title: string; text: string; href: string; image?: Img; whole?: boolean }[]
}) {
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="cards">
        {p.items.map((c) => (
          <li className="card" key={c.href}>
            {c.image && (
              <Photo
                className={c.whole ? 'whole' : undefined}
                decorative
                img={c.image}
                sizes="(min-width: 60rem) 25rem, (min-width: 40rem) 50vw, 100vw"
              />
            )}
            <div>
              <h3>
                <A href={c.href}>{c.title}</A>
              </h3>
              <p>{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Photo and text side by side. */
export function Split(p: {
  title: string
  id?: string
  text: string[]
  image: Img
  caption?: string
  links?: LinkItem[]
}) {
  return (
    <section className="wrap split" id={p.id}>
      <figure>
        <Photo className={p.image.height > p.image.width ? 'tall' : undefined} img={p.image} />
        {p.caption && <figcaption>{p.caption}</figcaption>}
      </figure>
      <div>
        <h2>{p.title}</h2>
        <div className="prose">
          <Paras items={p.text} />
        </div>
        <Links links={p.links} />
      </div>
    </section>
  )
}

/** Photos with captions; each opens the whole picture. */
export function Gallery(p: { title?: string; intro?: string; id?: string; items: { image: Img; caption: string }[] }) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="gallery">
        {p.items.map(({ image, caption }) => (
          <li key={image.id}>
            <figure>
              <a href={image.url}>
                <Photo
                  className={image.width === image.height ? 'whole' : undefined}
                  img={image}
                  sizes="(min-width: 60rem) 25rem, (min-width: 34rem) 50vw, 100vw"
                />
              </a>
              <figcaption>{caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Short signed excerpts. */
export function Excerpts(p: { title: string; id?: string; intro?: string; items: { text: string; by: string; from?: string }[] }) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className="excerpts">
        {p.items.map((e) => (
          <figure key={e.by}>
            <blockquote>
              <p>{e.text}</p>
            </blockquote>
            <figcaption>
              <strong>{e.by}</strong>
              {e.from && <span>{e.from}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

/** Opening hours of every address, side by side. */
export async function Hours() {
  const places = openFirst(await getPlaces())
  return (
    <section className="wrap hours">
      {places.map((place) => (
        <div key={place.slug}>
          <h2>
            <A href={`/contact#${place.slug}`}>{place.name}</A>
          </h2>
          <p>{place.address}</p>
          <Week place={place} />
          <OpenNow place={place} />
        </div>
      ))}
    </section>
  )
}

export function CleaningDay(p: { title: string; text: string[]; id?: string }) {
  return (
    <section className="wrap" id={p.id}>
      <Head title={p.title} />
      <div className="prose">
        <Paras items={p.text} />
        <NextCleaning />
      </div>
    </section>
  )
}

/** Every address with its hours, phones, map and what can be done there. */
export async function Places() {
  return (
    <>
      {(await getPlaces()).map((place) => (
        <section className="wrap place" id={place.slug} key={place.slug}>
          <div>
            <h2>{place.name}</h2>
            <dl className="facts">
              <dt>Adresa</dt>
              <dd>
                {place.address}
                {place.postcode ? `, ${place.postcode} Galați` : ', Galați'}
              </dd>
              <dt>Program</dt>
              <dd>
                <Week place={place} />
                <OpenNow place={place} />
              </dd>
              <dt>Telefon</dt>
              {place.phones.map((t) => (
                <dd key={(t.label ?? '') + t.number}>
                  <Tel number={t.number} />
                  {t.label && ` (${t.label})`}
                </dd>
              ))}
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${place.email}`}>{place.email}</a>
              </dd>
              <dt>Pe hartă</dt>
              <dd>
                <A href={`https://www.google.com/maps/search/?api=1&query=${place.point}`}>
                  Deschide în Google Maps<span className="sr-only">: {place.name}</span>
                </A>
              </dd>
              {place.facebook && (
                <>
                  <dt>Facebook</dt>
                  <dd>
                    <A href={place.facebook}>Pagina filialei</A>
                  </dd>
                </>
              )}
            </dl>
          </div>
          <div>
            {place.image && <Photo img={place.image} />}
            {place.todo && <Todo text={place.todo} />}
            <div className="prose">
              <Items items={place.notes} />
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

/** The half-round window above the reading room, drawn in a few lines. */
const Fanlight = () => (
  <svg aria-hidden="true" className="fanlight" fill="none" viewBox="0 0 400 206">
    <path d="M4 202a196 196 0 0 1 392 0zM30 202a170 170 0 0 1 340 0M160 202a40 40 0 0 1 80 0" />
    <path d="M37 154 163 188M65 104l107 70M110 62l74 104M165 37l27 126M363 154l-126 34M335 104 228 174M290 62l-74 104M235 37l-27 126" />
  </svg>
)

export function Quote(p: { text: string; by: string; after: string; links: LinkItem[] }) {
  return (
    <section className="quote">
      <div className="wrap">
        <Fanlight />
        <div>
          <blockquote>
            <p>{p.text}</p>
          </blockquote>
          <p className="quote-by">{p.by}</p>
          <p>{p.after}</p>
          <Links links={p.links} />
        </div>
      </div>
    </section>
  )
}

/* ── Every page ─────────────────────────────────────────────────────────── */

export const Crumbs: React.FC<{ trail?: LinkItem[]; here: string }> = ({ trail = [], here }) => (
  <nav aria-label="Fir de navigare" className="crumbs">
    {[{ label: 'Acasă', href: '/' }, ...trail].map((l) => (
      <React.Fragment key={l.href}>
        <A href={l.href}>{l.label}</A> <span aria-hidden="true">/</span>{' '}
      </React.Fragment>
    ))}
    <span aria-current="page">{here}</span>
  </nav>
)

export function PageHead(p: {
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
  /** Links to the sections of a long page. */
  toc?: LinkItem[]
}) {
  return (
    <div className="page-head">
      <div className={`wrap${p.image ? ' with-photo' : ''}`}>
        <div>
          <Crumbs here={p.title} />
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
            <Photo eager img={p.image} />
            {p.caption && <figcaption>{p.caption}</figcaption>}
          </figure>
        )}
      </div>
      {p.toc && (
        <nav aria-label="Pe această pagină" className="wrap toc">
          <ul>
            {p.toc.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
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
        <Items items={p.list} />
        <Paras items={p.after} />
      </div>
      <Links links={p.links} />
    </section>
  )
}

/** Short texts side by side, without boxes. */
export function Columns(p: {
  title?: string
  intro?: string
  id?: string
  items: { title: string; text?: string[]; list?: string[] }[]
}) {
  const H = p.title ? 'h3' : 'h2'
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className={`columns columns-${Math.min(p.items.length, 3)}`}>
        {p.items.map((i) => (
          <div className="prose" key={i.title}>
            <H>{i.title}</H>
            <Paras items={i.text} />
            <Items items={i.list} />
          </div>
        ))}
      </div>
    </section>
  )
}

/** A numbered sequence, for things done in order. */
export function Steps(p: {
  title: string
  intro?: string
  items: { title: string; text: string }[]
  id?: string
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ol className="steps">
        {p.items.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>
              <Rich text={s.text} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Rows under group headings; prices, hours, weekly activities. */
export function Table(p: {
  title?: string
  intro?: string
  id?: string
  columns: string[]
  groups: { title?: string; rows: string[][] }[]
  note?: string
  /** The last column holds prices: set to the right. */
  prices?: boolean
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <table className={p.prices ? 'data prices' : 'data'}>
        <thead>
          <tr>
            {p.columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        {p.groups.map((g, n) => (
          <tbody key={g.title ?? n}>
            {g.title && (
              <tr className="group">
                <th colSpan={p.columns.length} scope="rowgroup">
                  {g.title}
                </th>
              </tr>
            )}
            {g.rows.map((r) => (
              <tr key={r.join('|')}>
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row">
                      <Rich text={c} />
                    </th>
                  ) : (
                    <td data-label={p.columns[i]} key={i}>
                      <Rich text={c} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      {p.note && (
        <p className="small">
          <Rich text={p.note} />
        </p>
      )}
    </section>
  )
}

/** Something the library still has to supply, impossible to mistake for content. */
export function Placeholder(p: { text: string }) {
  return (
    <div className="wrap todo-wrap">
      <Todo text={p.text} />
    </div>
  )
}

/** Documents and other long lists of links, under their own headings. */
export function LinkGroups(p: {
  title?: string
  intro?: string
  groups: { title?: string; text?: string; links: LinkItem[] }[]
  id?: string
  links?: LinkItem[]
}) {
  const H = p.title ? 'h3' : 'h2'
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className={`link-groups${p.groups.length === 1 ? ' one' : ''}`}>
        {p.groups.map((g, i) => (
          <div key={g.title ?? i}>
            {g.title && <H>{g.title}</H>}
            {g.text && (
              <p>
                <Rich text={g.text} />
              </p>
            )}
            <ul>
              {g.links.map((l) => (
                <li key={l.href + l.label}>
                  <A href={l.href}>{l.label}</A>
                  {l.note && <span>{l.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Links links={p.links} />
    </section>
  )
}

/** Covers with a caption. */
export function Covers(p: {
  title?: string
  intro?: string
  id?: string
  /** Without `image` the title stands on a plain tile. */
  items: { title: string; text?: string; href?: string; image?: Img }[]
  links?: LinkItem[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="covers">
        {p.items.map((i) => {
          const caption = (
            <>
              <strong>{i.title}</strong>
              {i.text && <span>{i.text}</span>}
            </>
          )
          return (
            <li key={i.title + (i.text ?? '')}>
              <div>
                {i.image ? (
                  <Photo decorative img={i.image} sizes="13rem" />
                ) : (
                  <b aria-hidden="true">{i.title}</b>
                )}
              </div>
              {i.href ? (
                <a href={i.href} rel="noopener">
                  {caption}
                  {/^https?:/.test(i.href) && <span className="sr-only"> (pe alt site)</span>}
                </a>
              ) : (
                <p>{caption}</p>
              )}
            </li>
          )
        })}
      </ul>
      <Links links={p.links} />
    </section>
  )
}

export function Timeline(p: { items: { year: string; text: string[]; image?: Img }[] }) {
  return (
    <ol className="wrap timeline">
      {p.items.map((i) => (
        <li key={i.year}>
          <h2>{i.year}</h2>
          <div className="prose">
            <Paras items={i.text} />
          </div>
          {i.image && <Photo img={i.image} sizes="18rem" />}
        </li>
      ))}
    </ol>
  )
}
