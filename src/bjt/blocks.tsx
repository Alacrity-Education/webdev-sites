import React from 'react'

import { getEvents, getSections } from './data'
import { EventStatus, Today } from './live'
import type { EventDoc, Img, LinkItem, Section } from './types'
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

const tel = (s: Section) => `tel:+4${(s.phone ?? '').replace(/\D/g, '')}`

/* ── Front page ─────────────────────────────────────────────────────────── */

export function HomeHero(p: { title: string; lead: string; image: Img; links: LinkItem[] }) {
  return (
    <section className="hero">
      <Photo eager img={p.image} />
      <div className="wrap">
        <div>
          <h1>{p.title}</h1>
          <p className="lead">
            <Rich text={p.lead} />
          </p>
        </div>
        <Links links={p.links} />
      </div>
    </section>
  )
}

/** Today's usual hours. The two rows come from the slugs `imprumut-adulti` and `mediateca`. */
export async function TodayHours(p: { note: string }) {
  const sections = await getSections()
  const main = sections.find((s) => s.slug === 'imprumut-adulti')!.hours!
  const late = sections.find((s) => s.slug === 'mediateca')!.hours!
  return (
    <section aria-label="Program" className="wrap">
      <Today late={late} main={main} />
      <p className="small">
        <Rich text={p.note} />
      </p>
    </section>
  )
}

const EventRow: React.FC<{ e: EventDoc }> = ({ e }) => (
  <li className="event-row">
    <p className="event-when">{e.when}</p>
    <div>
      <p className="event-kind">
        {e.kind} <EventStatus end={e.end} openEnd={e.openEnd} start={e.start} />
      </p>
      <h2>
        <A href={`/evenimente/${e.slug}`}>{e.title}</A>
      </h2>
      <p>{e.excerpt}</p>
    </div>
    {e.image && <Photo img={{ ...e.image, alt: '' }} sizes="9rem" />}
  </li>
)

/** `featured` comes first, then the newest others that have a picture. */
export async function HomeEvents(p: { title: string; featured: string; limit: number }) {
  const events = await getEvents()
  const first = events.find((e) => e.slug === p.featured)
  if (!first) throw new Error(`homeEvents: no event with slug "${p.featured}"`)
  const shown = [first, ...events.filter((e) => e !== first && e.image).slice(0, p.limit - 1)]
  return (
    <section className="wrap">
      <Head title={p.title} />
      <ul className="cards">
        {shown.map((e) => (
          <li className="card" key={e.slug}>
            {e.image && (
              <Photo
                className="poster-thumb"
                img={{ ...e.image, alt: '' }}
                sizes="(min-width: 60rem) 400px, 100vw"
              />
            )}
            <div>
              <p className="event-kind">
                {e.kind} <EventStatus end={e.end} openEnd={e.openEnd} start={e.start} />
              </p>
              <h3>
                <A href={`/evenimente/${e.slug}`}>{e.title}</A>
              </h3>
              <p className="event-when">{e.when}</p>
              <p>{e.excerpt}</p>
            </div>
          </li>
        ))}
      </ul>
      <Links links={[{ label: 'Toate evenimentele', href: '/evenimente' }]} />
    </section>
  )
}

/** A numbered sequence. `tone: "teal"` makes it the page's one coloured section. */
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

/** All sections, grouped by floor from the top down. */
export async function Floors(p: { title: string; intro?: string }) {
  const sections = await getSections()
  const floors = [...new Set(sections.map((s) => s.floor))]
  return (
    <section className="wrap" id="etaje">
      <Head intro={p.intro} title={p.title} />
      <div className="floors">
        {floors.map((floor) => (
          <div key={floor}>
            <h3>{floor}</h3>
            <ul>
              {sections
                .filter((s) => s.floor === floor)
                .map((s) => (
                  <li key={s.slug}>
                    <A href={`/sectii#${s.slug}`}>{s.name}</A>
                    <span>
                      {s.short}
                      {s.floorNote && `. ${s.floorNote}`}
                    </span>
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

/** Short texts as cards, each with its own link. */
export function Cards(p: {
  title?: string
  items: { title: string; text: string[]; links?: LinkItem[] }[]
}) {
  return (
    <section className="wrap">
      <Head title={p.title} />
      <ul className="cards">
        {p.items.map((i) => (
          <li className="card" key={i.title}>
            <div>
              {p.title ? <h3>{i.title}</h3> : <h2>{i.title}</h2>}
              <Paras items={i.text} />
              <Links links={i.links} />
            </div>
          </li>
        ))}
      </ul>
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
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className="link-groups">
        {p.groups.map((g) => (
          <div id={g.id} key={g.title}>
            {p.title ? <h3>{g.title}</h3> : <h2>{g.title}</h2>}
            {g.text && <p>{g.text}</p>}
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
          {s.image && <Photo img={s.image} sizes="(min-width: 60rem) 300px, 100vw" />}
          <div>
            <p className="floor-tag">{s.floor}</p>
            <h2>{s.name}</h2>
            {s.floorNote && <p className="floor-note">{s.floorNote}</p>}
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
      note={[p.note, ...sections.map((s) => s.floorNote && `* ${s.name}: ${s.floorNote}`)]
        .filter(Boolean)
        .join(' ')}
      rows={sections.map((s) => [
        `[${s.name}](/sectii#${s.slug})`,
        s.floorNote ? `${s.floor} *` : s.floor,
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
      <ul className="event-list">
        {events.map((e) => (
          <EventRow e={e} key={e.slug} />
        ))}
      </ul>
    </section>
  )
}
