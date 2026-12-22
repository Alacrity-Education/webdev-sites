import React from 'react'

import { CATALOG_URL } from '@/utilities/siteMetadata'
import { getEvents, getSections } from './data'
import { EventStatus, Today } from './live'
import type { EventDoc, Img, LinkItem, Section } from './types'
import { A, Balustrade, Paras, Photo, Rich } from './ui'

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

const tel = (s: Section) => `tel:+4${(s.phone ?? '').replace(/\D/g, '')}`

/* ── Front page ─────────────────────────────────────────────────────────── */

export async function HomeHero(p: {
  title: string
  lead: string
  image: Img
  links: LinkItem[]
  hoursNote: string
}) {
  const sections = await getSections()
  const main = sections.find((s) => s.slug === 'imprumut-adulti')!.hours!
  const late = sections.find((s) => s.slug === 'mediateca')!.hours!
  return (
    <section className="hero">
      <div className="hero-photo">
        <Photo eager img={p.image} />
        <Balustrade />
      </div>
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>{p.title}</h1>
          <p className="lead">
            <Rich text={p.lead} />
          </p>
          <Links links={p.links} />
        </div>
        <div className="hero-hours">
          <Today late={late} main={main} />
          <p className="small">
            <Rich text={p.hoursNote} />
          </p>
        </div>
      </div>
    </section>
  )
}

const EventRow: React.FC<{ e: EventDoc; level?: 2 | 3 }> = ({ e, level = 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <li className="event-row">
      <p className="event-when">{e.when}</p>
      <div>
        <p className="event-kind">
          {e.kind} <EventStatus end={e.end} openEnd={e.openEnd} start={e.start} />
        </p>
        <H>
          <A href={`/evenimente/${e.slug}`}>{e.title}</A>
        </H>
        <p>{e.excerpt}</p>
      </div>
    </li>
  )
}

export async function HomeEvents(p: { title: string; featured: string; limit: number }) {
  const events = await getEvents()
  const first = events.find((e) => e.slug === p.featured)
  if (!first) throw new Error(`homeEvents: no event with slug "${p.featured}"`)
  const rest = events.filter((e) => e !== first).slice(0, p.limit)
  return (
    <section className="wrap home-events">
      <Head title={p.title} />
      <div className="home-events-grid">
        <article className="featured">
          {first.image && (
            <Photo img={first.image} sizes="(min-width: 60rem) 260px, 60vw" />
          )}
          <div>
            <p className="event-kind">
              {first.kind}{' '}
              <EventStatus end={first.end} openEnd={first.openEnd} start={first.start} />
            </p>
            <h3>
              <A href={`/evenimente/${first.slug}`}>{first.title}</A>
            </h3>
            <p className="event-when">{first.when}</p>
            <p>{first.excerpt}</p>
          </div>
        </article>
        <ul className="event-list">
          {rest.map((e) => (
            <EventRow e={e} key={e.slug} />
          ))}
        </ul>
      </div>
      <p className="actions">
        <A className="btn btn-line" href="/evenimente">
          Toate evenimentele
        </A>
      </p>
    </section>
  )
}

/** The card, drawn as steps because it is a sequence. `tone` puts it on teal. */
export function Steps(p: {
  title: string
  intro?: string
  items: { title: string; text: string }[]
  links?: LinkItem[]
  tone?: 'teal'
  id?: string
}) {
  return (
    <section className={p.tone === 'teal' ? 'band-teal' : ''} id={p.id}>
      <div className="wrap">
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
      </div>
    </section>
  )
}

/** The building in section: floors stacked top to bottom, rooms as cells. */
export async function Building(p: { title: string; intro?: string }) {
  const sections = await getSections()
  const floors = [...new Set(sections.map((s) => s.floor))]
  return (
    <section className="wrap" id="cladirea">
      <Head intro={p.intro} title={p.title} />
      <div className="building">
        <div aria-hidden="true" className="fins" />
        {floors.map((floor) => (
          <div className="floor" key={floor}>
            <h3>{floor}</h3>
            <ul>
              {sections
                .filter((s) => s.floor === floor)
                .map((s) => (
                  <li key={s.slug}>
                    <A href={`/sectii#${s.slug}`}>
                      <strong>{s.name}</strong>
                      <span>{s.short}</span>
                    </A>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Inner pages ────────────────────────────────────────────────────────── */

export function PageHead(p: { title: string; lead?: string; image?: Img; links?: LinkItem[] }) {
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
        {p.image && <Photo eager img={p.image} sizes="(min-width: 60rem) 45vw, 100vw" />}
      </div>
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
        {p.list && (
          <ul>
            {p.list.map((t) => (
              <li key={t}>
                <Rich text={t} />
              </li>
            ))}
          </ul>
        )}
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
      <Photo img={p.image} sizes="(min-width: 60rem) 50vw, 100vw" />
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

/** Two short texts side by side, without photos. */
export function Pair(p: { items: { title: string; text: string[]; links?: LinkItem[] }[] }) {
  return (
    <section className="wrap pair">
      {p.items.map((i) => (
        <div key={i.title}>
          <h2>{i.title}</h2>
          <div className="prose">
            <Paras items={i.text} />
          </div>
          <Links links={i.links} />
        </div>
      ))}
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
      <div className="table-scroll" role="region" aria-label={p.title} tabIndex={0}>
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
      </div>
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
    <div className="wrap">
      <p className="todo">
        <strong>De completat de bibliotecă:</strong> <Rich text={p.text} />
      </p>
    </div>
  )
}

/** Collection sizes as shelves: the length of the shelf is the number of volumes. */
export function Shelves(p: {
  title: string
  intro?: string
  items: { label: string; value: number; text: string; href: string }[]
  note?: string
}) {
  const max = Math.max(...p.items.map((i) => i.value))
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <dl className="shelves">
        {p.items.map((i) => (
          <div key={i.label}>
            <dt>
              <A href={i.href}>{i.label}</A>
            </dt>
            <dd>
              <span
                aria-hidden="true"
                className="shelf"
                style={{ width: `${(i.value / max) * 100}%` }}
              />
              <span>{i.text}</span>
            </dd>
          </div>
        ))}
      </dl>
      {p.note && (
        <p className="small">
          <Rich text={p.note} />
        </p>
      )}
    </section>
  )
}

export function LinkGroups(p: {
  title?: string
  intro?: string
  groups: { title: string; links: LinkItem[] }[]
  id?: string
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className="link-groups">
        {p.groups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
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

export function Timeline(p: {
  title: string
  intro?: string
  items: { year: string; text: string }[]
}) {
  return (
    <section className="wrap" id="istoric">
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

/** Every section with its hours and contacts; content/sections feeds it. */
export async function SectionList() {
  const sections = await getSections()
  return (
    <div className="wrap section-list">
      {sections.map((s) => (
        <article className={s.image ? 'has-photo' : ''} id={s.slug} key={s.slug}>
          {s.image && <Photo img={s.image} sizes="(min-width: 60rem) 380px, 100vw" />}
          <div>
            <p className="floor-tag">{s.floor}</p>
            <h2>{s.name}</h2>
            <div className="prose">
              <Paras items={s.body} />
            </div>
          </div>
          <dl className="contact-facts">
            {s.hours && (
              <>
                <dt>Program</dt>
                <dd>
                  Luni–joi {s.hours.luJo}
                  <br />
                  Vineri {s.hours.vi}
                </dd>
              </>
            )}
            {s.phone && (
              <>
                <dt>Telefon</dt>
                <dd>
                  <a href={tel(s)}>{s.phone}</a>
                  {s.ext && `, interior ${s.ext}`}
                </dd>
              </>
            )}
            {s.email && (
              <>
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${s.email}`}>{s.email}</a>
                </dd>
              </>
            )}
          </dl>
        </article>
      ))}
    </div>
  )
}

export async function HoursTable(p: { title: string; intro?: string; note?: string }) {
  const sections = (await getSections()).filter((s) => s.hours)
  return (
    <Table
      columns={['Secție', 'Unde', 'Luni–joi', 'Vineri', 'Telefon']}
      intro={p.intro}
      note={p.note}
      rows={sections.map((s) => [
        `[${s.name}](/sectii#${s.slug})`,
        s.floor,
        s.hours!.luJo,
        s.hours!.vi,
        `[${s.phone}](${tel(s)})${s.ext ? `, int. ${s.ext}` : ''}`,
      ])}
      title={p.title}
    />
  )
}

export async function EventList() {
  const events = await getEvents()
  return (
    <section className="wrap">
      <ul className="event-list full">
        {events.map((e) => (
          <EventRow e={e} key={e.slug} level={2} />
        ))}
      </ul>
    </section>
  )
}

export function CatalogBand(p: { title: string; text: string }) {
  return (
    <section className="band-teal catalog-band">
      <div className="wrap">
        <h2>{p.title}</h2>
        <p>
          <Rich text={p.text} />
        </p>
        <A className="btn btn-light" href={CATALOG_URL}>
          Deschide catalogul online
        </A>
      </div>
    </section>
  )
}
