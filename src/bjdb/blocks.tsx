import React from 'react'

import { getEvents, getSections } from './data'
import { dayNumber, formatRange, monthName } from './dates'
import { weekLines } from './hours'
import { EventStatus, Notices, Today } from './live'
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

const Items: React.FC<{ items?: string[]; className?: string }> = ({ items, className }) =>
  items?.length ? (
    <ul className={className}>
      {items.map((t) => (
        <li key={t}>
          <Rich text={t} />
        </li>
      ))}
    </ul>
  ) : null

const Tel: React.FC<{ phone: string }> = ({ phone }) => (
  <a href={`tel:+4${phone.replace(/\D/g, '')}`}>{phone}</a>
)

const Week: React.FC<{ s: Section }> = ({ s }) => (
  <>
    <ul className="week">
      {weekLines(s.hours!.week).map((l) => (
        <li key={l.days}>
          <span>{l.days}</span> <strong>{l.hours}</strong>
        </li>
      ))}
    </ul>
    <Notices periods={s.hours!.periods} />
  </>
)

const withHours = async () => (await getSections()).filter((s) => s.hours)

/* ── Front page ─────────────────────────────────────────────────────────── */

/** `title` holds one line per entry, so the library's name never breaks mid-quote. */
export function HomeHero(p: { title: string[]; lead: string; image: Img; links: LinkItem[] }) {
  return (
    <section className="hero">
      <div className="hero-text">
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
      <Photo eager img={p.image} />
    </section>
  )
}

export async function TodayHours(p: { title: string; note: string }) {
  const rows = (await withHours()).map((s) => ({ slug: s.slug, name: s.name, hours: s.hours! }))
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

const EventCard: React.FC<{ e: EventDoc; level?: 'h2' | 'h3' }> = ({ e, level: H = 'h3' }) => (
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
        {formatRange(e.start, e.end)} <EventStatus end={e.end} start={e.start} />
      </p>
      <H>
        <A href={`/evenimente/${e.slug}`}>{e.title}</A>
      </H>
      <p>{e.excerpt}</p>
    </div>
  </li>
)

export async function HomeEvents(p: { title: string; intro?: string; limit: number }) {
  const events = await getEvents()
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="cards">
        {events.slice(0, p.limit).map((e) => (
          <EventCard e={e} key={e.slug} />
        ))}
      </ul>
      <Links links={[{ label: 'Toate evenimentele', href: '/evenimente' }]} />
    </section>
  )
}

export async function EventList(p: { title: string; intro?: string }) {
  const events = await getEvents()
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="cards">
        {events.map((e) => (
          <EventCard e={e} key={e.slug} />
        ))}
      </ul>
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

/** Many short links of one kind: years, magazine issues, newspaper numbers. */
export function Issues(p: {
  title?: string
  intro?: string
  id?: string
  /** What every link is, for people who hear it out of context: "Buget 2024". */
  prefix: string
  /** Few links per group: set the groups side by side. */
  compact?: boolean
  /** An issue without `href` is one whose file the library still has to supply. */
  groups: { title?: string; prefix?: string; links: { label: string; href?: string }[] }[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className={p.compact ? 'issues compact' : 'issues'}>
        {p.groups.map((g, i) => (
          <div key={g.title ?? i}>
            {g.title && <h3>{g.title}</h3>}
            <ul>
              {g.links.map((l) => (
                <li key={l.label}>
                  {l.href ? (
                    <a href={l.href} rel="noopener">
                      <span className="sr-only">{g.prefix ?? p.prefix} </span>
                      {l.label}
                    </a>
                  ) : (
                    <mark className="placeholder">
                      {l.label}
                      <span className="sr-only">: fișier de completat</span>
                    </mark>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

/** Old books, set like the cards of a paper catalogue: heading, title, imprint. */
export function Books(p: {
  title: string
  intro?: string
  id?: string
  items: { author?: string; title: string; imprint?: string; href: string }[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="books">
        {p.items.map((b) => (
          <li key={b.href}>
            {b.author && <strong>{b.author}</strong>}
            <a href={b.href} rel="noopener">
              {b.title}
            </a>
            {b.imprint && <span>{b.imprint}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Plain names under headings, in as many columns as fit. */
export function Names(p: {
  title?: string
  intro?: string
  id?: string
  groups: { title?: string; items: string[] }[]
}) {
  const H = p.title ? 'h3' : 'h2'
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      {p.groups.map((g, i) => (
        <div className="names" key={g.title ?? i}>
          {g.title && <H>{g.title}</H>}
          <Items items={g.items} />
        </div>
      ))}
    </section>
  )
}

export function Timeline(p: {
  title: string
  intro?: string
  items: { year: string; text: string; image?: Img }[]
}) {
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ol className="timeline">
        {p.items.map((i) => (
          <li key={i.year}>
            <strong>{i.year}</strong>
            <p>
              <Rich text={i.text} />
            </p>
            {i.image && <Photo img={i.image} />}
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Gallery(p: { title: string; items: Img[] }) {
  return (
    <section className="wrap">
      <Head title={p.title} />
      <div className="gallery">
        {p.items.map((i) => (
          <Photo img={i} key={i.id} />
        ))}
      </div>
    </section>
  )
}

/* ── Sections and hours; content/sections feeds all of these ────────────────────── */

export async function SectionList() {
  const sections = await getSections()
  return (
    <div className="wrap section-list">
      {sections.map((s) => (
        <article id={s.slug} key={s.slug}>
          <div>
            <h2>{s.name}</h2>
            {s.patron && <p className="patron">„{s.patron}”</p>}
            <div className="prose">
              <Paras items={s.body} />
              <Items items={s.list} />
            </div>
          </div>
          <div>
            {s.image && <Photo img={s.image} />}
            <dl className="facts">
              <dt>Adresa</dt>
              <dd>{s.place}</dd>
              {s.hours && (
                <>
                  <dt>Program</dt>
                  <dd>
                    <Week s={s} />
                  </dd>
                </>
              )}
              {s.phone && (
                <>
                  <dt>Telefon</dt>
                  <dd>
                    <Tel phone={s.phone} />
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
              {s.links?.map((l) => (
                <React.Fragment key={l.href}>
                  <dt>{l.note}</dt>
                  <dd>
                    <A href={l.href}>{l.label}</A>
                  </dd>
                </React.Fragment>
              ))}
            </dl>
          </div>
        </article>
      ))}
    </div>
  )
}

export async function HoursTable() {
  return (
    <section className="wrap" aria-label="Programul secțiilor">
      <ul className="hours">
        {(await withHours()).map((s) => (
          <li key={s.slug}>
            <div>
              <h2>
                <A href={`/sectii#${s.slug}`}>{s.name}</A>
              </h2>
              <p>{s.place}</p>
              {s.phone && (
                <p>
                  Tel. <Tel phone={s.phone} />
                </p>
              )}
            </div>
            <div>
              <Week s={s} />
              {s.hours!.note && <p className="small">{s.hours!.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Phone and e-mail of every section, on the contact page. */
export async function Contacts(p: { title: string }) {
  const sections = (await getSections()).filter((s) => s.phone && s.email)
  return (
    <Table
      columns={['Secția', 'Telefon', 'E-mail']}
      rows={sections.map((s) => [
        `[${s.name}](/sectii#${s.slug})`,
        `[${s.phone}](tel:+4${s.phone!.replace(/\D/g, '')})`,
        `[${s.email}](mailto:${s.email})`,
      ])}
      title={p.title}
    />
  )
}
