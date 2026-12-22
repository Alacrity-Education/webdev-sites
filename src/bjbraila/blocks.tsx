import React from 'react'

import { getEvents, getPlaces, getSections } from './data'
import { dayNumber, formatRange, monthName } from './dates'
import { weekLines } from './hours'
import { BookList, EventStatus, OpenNow, Today } from './live'
import type { EventDoc, Img, LinkItem, Place, Section } from './types'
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

export const Week: React.FC<{ place: Place }> = ({ place }) => (
  <ul className="week">
    {weekLines(place.week).map((l) => (
      <li key={l.days}>
        <span>{l.days}</span> <strong>{l.hours}</strong>
      </li>
    ))}
  </ul>
)

export const sectionHref = (s: Section) => `/locatii-si-servicii/${s.slug}`

/* ── Front page ─────────────────────────────────────────────────────────── */

export function HomeHero(p: { title: string; lead: string; image: Img; links: LinkItem[] }) {
  return (
    <section className="hero">
      <Photo eager img={p.image} sizes="100vw" />
      <div className="hero-panel">
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
        <Links links={p.links} />
      </div>
    </section>
  )
}

/** Today's hours at every address, next to the things people come to the site for. */
export async function TodayAndTasks(p: {
  title: string
  note: string
  tasksTitle: string
  tasks: { label: string; href: string; text: string }[]
}) {
  const rows = (await getPlaces()).map(({ slug, name, about, week }) => ({ slug, name, about, week }))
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

const SectionCard: React.FC<{ s: Section; level: 'h2' | 'h3' }> = ({ s, level: H }) => (
  <li className="card">
    {s.image && (
      <Photo decorative img={s.image} sizes="(min-width: 60rem) 25rem, (min-width: 40rem) 50vw, 100vw" />
    )}
    <div>
      <H>
        <A href={sectionHref(s)}>{s.name}</A>
      </H>
      <p>{s.summary}</p>
    </div>
  </li>
)

/** `only`: slugs, in the order to show them. Without it, every section by address. */
export async function SectionCards(p: {
  title: string
  intro?: string
  only: string[]
  links?: LinkItem[]
}) {
  const sections = await getSections()
  const chosen = p.only.map((slug) => {
    const s = sections.find((x) => x.slug === slug)
    if (!s) throw new Error(`sectionCards: no section "${slug}"`)
    return s
  })
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="cards">
        {chosen.map((s) => (
          <SectionCard key={s.slug} level="h3" s={s} />
        ))}
      </ul>
      <Links links={p.links} />
    </section>
  )
}

/** Every address with its hours, phones and the sections found there. */
export async function Places() {
  const [places, sections] = await Promise.all([getPlaces(), getSections()])
  return (
    <>
      {places.map((place) => (
        <section className="wrap place" id={place.slug} key={place.slug}>
          <div className="place-head">
            <div>
              <h2>{place.name}</h2>
              <p>{place.address}</p>
            </div>
            <div>
              <Week place={place} />
              <OpenNow week={place.week} />
            </div>
            <ul>
              {place.phones.map((t) => (
                <li key={t.number}>
                  {t.label && `${t.label}: `}
                  <Tel number={t.number} />
                </li>
              ))}
            </ul>
          </div>
          <ul className="cards">
            {sections
              .filter((s) => s.place.id === place.id)
              .map((s) => (
                <SectionCard key={s.slug} level="h3" s={s} />
              ))}
          </ul>
        </section>
      ))}
    </>
  )
}

export function Quote(p: { text: string; by: string; after: string; links: LinkItem[] }) {
  return (
    <section className="quote">
      <div className="wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" height={1245} loading="lazy" src="/sigla-galben.svg" width={745} />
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

/** Covers with a caption: magazine issues and recommended books. */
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
                  <span className="sr-only"> (PDF)</span>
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

export function Bibliography(p: { label: string; groups: { title: string; items: string[][] }[] }) {
  return (
    <div className="wrap">
      <BookList groups={p.groups} label={p.label} />
    </div>
  )
}

/** Phones of every address and the general contact details. */
export async function Contacts(p: { email: string; fax: string; isil: string; map: string }) {
  const places = await getPlaces()
  return (
    <section className="wrap contacts">
      {places.map((place) => (
        <div key={place.slug}>
          <h2>{place.name}</h2>
          <p>{place.about}</p>
          <dl className="facts">
            <dt>Adresa</dt>
            <dd>{place.address}</dd>
            <dt>Telefon</dt>
            {place.phones.map((t) => (
              <dd key={t.number}>
                {t.label && `${t.label}: `}
                <Tel number={t.number} />
              </dd>
            ))}
            <dt>Program</dt>
            <dd>
              <Week place={place} />
            </dd>
          </dl>
          <OpenNow week={place.week} />
        </div>
      ))}
      <div className="contacts-general">
        <h2>Date generale</h2>
        <dl className="facts">
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${p.email}`}>{p.email}</a>
          </dd>
          <dt>Fax</dt>
          <dd>{p.fax}</dd>
          <dt>Cod ISIL</dt>
          <dd>{p.isil}</dd>
          <dt>Hartă</dt>
          <dd>
            <A href={p.map}>Piața Poligon nr. 4 în Google Maps</A>
          </dd>
        </dl>
      </div>
    </section>
  )
}
