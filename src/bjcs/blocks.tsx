import React from 'react'

import { getEvents, getNews, getSections } from './data'
import { dayNumber, formatDate, formatRange, monthName } from './dates'
import { weekLines } from './hours'
import { EventStatus, Notices, Today } from './live'
import { PageEdge } from './Mark'
import type { EventDoc, Img, LinkItem, NewsItem, Section } from './types'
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

const Items: React.FC<{ items?: string[] }> = ({ items }) =>
  items?.length ? (
    <ul>
      {items.map((t) => (
        <li key={t}>
          <Rich text={t} />
        </li>
      ))}
    </ul>
  ) : null

/* ── Front page ─────────────────────────────────────────────────────────── */

/** `title` holds one sentence per entry, each on its own line. */
export function HomeHero(p: { title: string[]; lead: string; image: Img; links: LinkItem[] }) {
  return (
    <section className="hero">
      <div className="hero-media">
        <Photo eager img={p.image} />
        <PageEdge />
      </div>
      <div className="wrap hero-text">
        <h1>
          {p.title.map((line) => (
            <React.Fragment key={line}>
              <span>{line}</span>{' '}
            </React.Fragment>
          ))}
        </h1>
        <p className="lead">{p.lead}</p>
        <Links links={p.links} />
      </div>
    </section>
  )
}

export async function TodayHours(p: { title: string; note: string }) {
  const rows = (await getSections()).map(({ slug, name, hours }) => ({ slug, name, hours }))
  return (
    <section className="wrap today">
      <div>
        <h2>{p.title}</h2>
        <p className="small">
          <Rich text={p.note} />
        </p>
      </div>
      <div>
        <Today rows={rows} />
      </div>
    </section>
  )
}

/** Short entries in a grid: what the library offers. */
export function Services(p: {
  title?: string
  intro?: string
  id?: string
  items: { title: string; text: string }[]
  links?: LinkItem[]
}) {
  const H = p.title ? 'h3' : 'h2'
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="services">
        {p.items.map((s) => (
          <li key={s.title}>
            <H>{s.title}</H>
            <p>
              <Rich text={s.text} />
            </p>
          </li>
        ))}
      </ul>
      <Links links={p.links} />
    </section>
  )
}

export function Quote(p: { text: string; source: string; link?: LinkItem }) {
  return (
    <section className="quote">
      <figure className="wrap">
        <blockquote>
          <p>„{p.text}”</p>
        </blockquote>
        <figcaption>
          {p.source}
          {p.link && (
            <>
              <br />
              <A href={p.link.href}>{p.link.label}</A>
            </>
          )}
        </figcaption>
      </figure>
    </section>
  )
}

const when = (e: EventDoc) => e.when ?? formatRange(e.start, e.end)

const EventCard: React.FC<{ e: EventDoc }> = ({ e }) => (
  <li className="card">
    {e.image ? (
      <Photo className="poster-thumb" img={{ ...e.image, alt: '' }} />
    ) : (
      <p aria-hidden="true" className="poster-thumb date-thumb">
        <strong>{dayNumber(e.start)}</strong>
        {monthName(e.start)}
      </p>
    )}
    <div>
      <p className="event-when">
        {when(e)} <EventStatus end={e.end} start={e.start} />
      </p>
      <h3>
        <A href={`/evenimente/${e.slug}`}>{e.title}</A>
      </h3>
      <p>{e.excerpt}</p>
    </div>
  </li>
)

/** With `limit`, the newest ones and a link to the rest. */
export async function EventList(p: { title: string; intro?: string; limit?: number }) {
  const events = await getEvents()
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="cards">
        {events.slice(0, p.limit).map((e) => (
          <EventCard e={e} key={e.slug} />
        ))}
      </ul>
      {p.limit && <Links links={[{ label: 'Toate evenimentele', href: '/evenimente' }]} />}
    </section>
  )
}

/** The library's announcements. `kind` keeps one kind; `byYear` sets a heading per year. */
export async function News(p: {
  title?: string
  intro?: string
  id?: string
  kind?: string
  limit?: number
  byYear?: boolean
}) {
  const items = (await getNews()).filter((n) => !p.kind || n.kind === p.kind).slice(0, p.limit)
  const groups = p.byYear
    ? [...new Set(items.map((n) => n.date.slice(0, 4)))].map(
        (y): [string, NewsItem[]] => [y, items.filter((n) => n.date.startsWith(y))],
      )
    : [['', items] as [string, NewsItem[]]]
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      {groups.map(([year, list]) => (
        <div className="news" key={year}>
          {year && <h2>{year}</h2>}
          <ul>
            {list.map((n) => (
              <li key={n.href}>
                <time dateTime={n.date}>{formatDate(n.date)}</time>
                <span>
                  <A href={n.href}>{n.title}</A>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {p.limit && <Links links={[{ label: 'Toate noutățile', href: '/noutati' }]} />}
    </section>
  )
}

/* ── Every page ─────────────────────────────────────────────────────────── */

export function PageHead(p: {
  title: string
  lead?: string
  image?: Img
  links?: LinkItem[]
  /** Links to the sections of a long page. */
  toc?: LinkItem[]
}) {
  return (
    <div className={`page-head${p.image ? ' with-photo' : ''}`}>
      <div className="wrap">
        <div>
          <nav aria-label="Fir de navigare" className="crumbs">
            <A href="/">Acasă</A> <span aria-hidden="true">/</span>{' '}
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
        {p.image && <Photo eager img={p.image} />}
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

export function Split(p: {
  title: string
  text: string[]
  image: Img
  links?: LinkItem[]
  flip?: boolean
  id?: string
}) {
  return (
    <section className={`wrap split${p.flip ? ' flip' : ''}`} id={p.id}>
      <Photo img={p.image} />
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

export function Cards(p: {
  title?: string
  intro?: string
  id?: string
  items: { title: string; text: string[]; links?: LinkItem[] }[]
}) {
  const H = p.title ? 'h3' : 'h2'
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className={`cards cards-${p.items.length % 2 ? 3 : 2}`}>
        {p.items.map((i) => (
          <li className="card" key={i.title}>
            <div>
              <H>{i.title}</H>
              <Paras items={i.text} />
              {i.links?.map((l) => (
                <p className="card-link" key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** A numbered sequence, for things done in order. */
export function Steps(p: {
  title: string
  intro?: string
  items: { title: string; text: string }[]
  links?: LinkItem[]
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
      <Links links={p.links} />
    </section>
  )
}

export function Faq(p: { title: string; id?: string; items: { q: string; a: string[] }[] }) {
  return (
    <section className="wrap" id={p.id}>
      <Head title={p.title} />
      <div className="faq">
        {p.items.map((i) => (
          <details key={i.q}>
            <summary>{i.q}</summary>
            <div className="prose">
              <Paras items={i.a} />
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Table(p: {
  title?: string
  intro?: string
  columns: string[]
  rows: string[][]
  note?: string
  id?: string
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <table className="data">
        <thead>
          <tr>
            {p.columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {p.rows.map((r) => (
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
      <p className="todo">
        <strong>De completat de bibliotecă:</strong> <Rich text={p.text} />
      </p>
    </div>
  )
}

export function LinkGroups(p: {
  title?: string
  intro?: string
  groups: { id?: string; title: string; text?: string; links: LinkItem[] }[]
  id?: string
}) {
  const H = p.title ? 'h3' : 'h2'
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className="link-groups">
        {p.groups.map((g) => (
          <div id={g.id} key={g.title}>
            <H>{g.title}</H>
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
    </section>
  )
}

export function Timeline(p: {
  title: string
  intro?: string
  id?: string
  items: { year: string; text: string }[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ol className="timeline">
        {p.items.map((i) => (
          <li key={i.year}>
            <strong>{i.year}</strong>
            <p>
              <Rich text={i.text} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ── Addresses and hours; content/sections feeds this and the front page ── */

const Week: React.FC<{ s: Section }> = ({ s }) => (
  <>
    <ul className="week">
      {weekLines(s.hours.week).map((l) => (
        <li key={l.days}>
          {l.days} <strong>{l.hours}</strong>
        </li>
      ))}
    </ul>
    <Notices periods={s.hours.periods} />
    {s.hours.note && (
      <p className="small">
        <Rich text={s.hours.note} />
      </p>
    )}
  </>
)

export async function SectionList(p: { title: string; intro?: string }) {
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <div className="places">
        {(await getSections()).map((s) => (
          <article id={s.slug} key={s.slug}>
            <div>
              <h3>{s.name}</h3>
              <Paras items={s.body} />
            </div>
            <div>
              <h4>Adresă și telefon</h4>
              <p>{s.place}</p>
              {s.phones.map((t) => (
                <p key={t.number}>
                  <a href={`tel:+4${t.number.replace(/\D/g, '')}`}>{t.number}</a>
                  {t.note && ` (${t.note})`}
                </p>
              ))}
              {s.email && (
                <p>
                  <a href={`mailto:${s.email}`}>{s.email}</a>
                </p>
              )}
            </div>
            <div>
              <h4>Program</h4>
              <Week s={s} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
