import React from 'react'

import { formatRange } from './dates'
import { getEvents, getNotices, getSections } from './data'
import { EventStatus, TodayBookmark, Until } from './live'
import type { EventDoc, Img, LinkItem, Section } from './types'
import { A, Head, Links, Paras, Photo, Rich, Tel } from './ui'

const USUAL = 'imprumut-adulti' // the section whose hours stand for the library's

/* ── Front page ─────────────────────────────────────────────────────────── */

export async function HomeHero(p: { title: string; lead: string; links: LinkItem[] }) {
  const [sections, notices] = await Promise.all([getSections(), getNotices()])
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>{p.title}</h1>
        <p className="lead">{p.lead}</p>
        <Links links={p.links} />
      </div>
      <TodayBookmark
        periods={notices.flatMap((n) => n.periods)}
        usual={sections.find((s) => s.slug === USUAL)!.hours!}
      />
    </section>
  )
}

/** Temporary opening hours, from content/notices. */
export async function NoticeStrip() {
  const notices = await getNotices()
  return (
    <>
      {notices.map((n) => (
        <Until key={n.id} last={n.periods.at(-1)!.to}>
          <section className="wrap notice">
            <h2>{n.title}</h2>
            <dl>
              {n.periods.map((x) => (
                <div key={x.from}>
                  <dt>{formatRange(x.from, x.to).replace(/ \d{4}$/, '')}</dt>
                  <dd>{x.hours ? `${x.hours[0]}–${x.hours[1]}` : 'închis'}</dd>
                </div>
              ))}
            </dl>
            <p className="small">
              <Rich text={n.note} />
            </p>
          </section>
        </Until>
      ))}
    </>
  )
}

/** The building from the top floor down; content/sections feeds it. */
export async function Floors(p: { title: string; intro?: string; links?: LinkItem[] }) {
  const sections = (await getSections()).filter((s) => s.floor)
  const floors = [...new Set(sections.map((s) => s.floor))]
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <div className="floors">
        {floors.map((floor) => (
          <div className="floor" key={floor}>
            <h3>{floor}</h3>
            <ul>
              {sections
                .filter((s) => s.floor === floor)
                .map((s) => (
                  <li key={s.slug}>
                    <div>
                      <A href={`/sali-si-program#${s.slug}`}>{s.name}</A>
                      <p>{s.short}</p>
                    </div>
                    <p className="floor-hours">
                      {s.hours ? `${s.hours[0]}–${s.hours[1]}` : 'la evenimente'}
                    </p>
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

const EventKind: React.FC<{ e: EventDoc }> = ({ e }) => (
  <p className="event-kind">
    {e.kind} <EventStatus end={e.end} start={e.start} />
  </p>
)

/** The newest events. */
export async function HomeEvents(p: { title: string; intro?: string; limit: number }) {
  const events = (await getEvents()).slice(0, p.limit)
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <ul className="cards">
        {events.map((e) => (
          <li className="card" key={e.slug}>
            {e.image && <Photo className="poster-thumb" img={{ ...e.image, alt: '' }} />}
            <div>
              <EventKind e={e} />
              <h3>
                <A href={`/noutati/${e.slug}`}>{e.title}</A>
              </h3>
              <p className="event-when">{e.when}</p>
            </div>
          </li>
        ))}
      </ul>
      <Links links={[{ label: 'Toate noutățile', href: '/noutati' }]} />
    </section>
  )
}

/** A numbered sequence. */
export function Steps(p: {
  title: string
  intro?: string
  items: { title: string; text: string }[]
  links?: LinkItem[]
}) {
  return (
    <section className="wrap">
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

export function Figures(p: { title: string; items: { value: string; label: string }[]; note?: string }) {
  return (
    <section className="wrap">
      <Head title={p.title} />
      <dl className="figures">
        {p.items.map((i) => (
          <div key={i.label}>
            <dt>{i.label}</dt>
            <dd>{i.value}</dd>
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
        {p.image && <Photo eager img={p.image} />}
      </div>
    </div>
  )
}

export function Prose(p: {
  id?: string
  title?: string
  text?: string[]
  list?: string[]
  after?: string[]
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

export function Split(p: { title: string; text: string[]; image: Img; links?: LinkItem[]; id?: string }) {
  return (
    <section className="wrap split" id={p.id}>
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

/** Question on the left, answer on the right. */
export function Facts(p: { id?: string; title?: string; intro?: string; items: [string, string][] }) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <dl className="facts">
        {p.items.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>
              <Rich text={v} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Table(p: {
  id?: string
  title: string
  intro?: string
  columns: string[]
  rows: string[][]
  note?: string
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
  id?: string
  title?: string
  intro?: string
  groups: { id?: string; title?: string; text?: string[]; links: LinkItem[] }[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <div className={p.groups.length > 1 ? 'link-groups' : 'link-groups single'}>
        {p.groups.map((g, i) => (
          <div id={g.id} key={g.title ?? i}>
            {g.title && (p.title ? <h3>{g.title}</h3> : <h2>{g.title}</h2>)}
            <Paras items={g.text} />
            <ul>
              {g.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Timeline(p: { title?: string; items: { year: string; text: string }[] }) {
  return (
    <section className="wrap">
      <Head title={p.title} />
      <ol className="timeline">
        {p.items.map((i) => (
          <li key={i.year}>
            <h3>{i.year}</h3>
            <p>
              <Rich text={i.text} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const SectionFacts: React.FC<{ s: Section }> = ({ s }) => (
  <dl className="side-facts">
    {s.hours && (
      <>
        <dt>Program</dt>
        <dd>
          {!s.noDays && 'Luni–vineri, '}
          <span className="nowrap">
            {s.hours[0]}–{s.hours[1]}
          </span>
        </dd>
      </>
    )}
    {s.phone && (
      <>
        <dt>Telefon</dt>
        <dd>
          <Tel n={s.phone} />
          {s.ext && `, interior ${s.ext}`}
        </dd>
      </>
    )}
    {s.people && (
      <>
        <dt>Persoane de contact</dt>
        <dd>{s.people.join(', ')}</dd>
      </>
    )}
  </dl>
)

/** Every hall with its hours and contacts. */
export async function SectionList() {
  const sections = await getSections()
  return (
    <div className="wrap section-list">
      {sections.map((s) => (
        <article id={s.slug} key={s.slug}>
          <div>
            {s.floor && <p className="floor-tag">{s.floor}</p>}
            <h2>{s.name}</h2>
            {s.alt && <p className="alt-name">{s.alt}</p>}
            <div className="prose">
              <Paras items={s.body} />
            </div>
          </div>
          <SectionFacts s={s} />
        </article>
      ))}
    </div>
  )
}

export async function EventList() {
  const events = await getEvents()
  return (
    <section className="wrap">
      <ul className="event-list">
        {events.map((e) => (
          <li className="event-row" key={e.slug}>
            <p className="event-when">{e.when}</p>
            <div>
              <EventKind e={e} />
              <h2>
                <A href={`/noutati/${e.slug}`}>{e.title}</A>
              </h2>
              <p>
                <Rich text={e.excerpt} />
              </p>
            </div>
            {e.image && <Photo img={{ ...e.image, alt: '' }} />}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Staff(p: { groups: { title: string; people: string[] }[] }) {
  return (
    <section className="wrap">
      <ul className="staff">
        {p.groups.map((g) => (
          <li key={g.title}>
            <h2>{g.title}</h2>
            <ul>
              {g.people.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Gallery(p: { id?: string; title?: string; intro?: string; images: Img[] }) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="gallery">
        {p.images.map((img) => (
          <li key={img.id}>
            <figure>
              <Photo img={img} />
              <figcaption>{img.alt}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Titles of albums kept on the official site. */
export function Albums(p: { title: string; intro: string; items: string[]; links: LinkItem[] }) {
  return (
    <section className="wrap" id="albume">
      <Head intro={p.intro} title={p.title} />
      <ul className="albums">
        {p.items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <Links links={p.links} />
    </section>
  )
}

export async function Contact(p: { address: string; map: string; email: string; phone: string; facebook: string }) {
  const sections = (await getSections()).filter((s) => s.phone)
  return (
    <>
      <section className="wrap contact">
        <dl className="contact-main">
          <div>
            <dt>Telefon și fax</dt>
            <dd>
              <Tel n={p.phone} />
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${p.email}`}>{p.email}</a>
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              {p.address}
              <br />
              <A href={p.map}>Vedeți pe hartă</A>
            </dd>
          </div>
          <div>
            <dt>Facebook</dt>
            <dd>
              <A href={p.facebook}>Biblioteca Județeană Călărași</A>
            </dd>
          </div>
        </dl>
      </section>
      <Table
        columns={['Secție', 'Unde', 'Program', 'Telefon', 'Persoane de contact']}
        note="Sâmbătă și duminică, secțiile sunt închise. Pentru Sala Presei sunt publicate doar orele, fără zile."
        rows={sections.map((s) => [
          `[${s.name}](/sali-si-program#${s.slug})`,
          s.floor!,
          `${s.noDays ? '' : 'Luni–vineri, '}${s.hours!.join('\u2060–\u2060')}`,
          `[${s.phone}](tel:+4${s.phone!.replace(/\D/g, '')})${s.ext ? `, int.\u00a0${s.ext}` : ''}`,
          s.people!.join(', '),
        ])}
        title="Pe secții"
      />
    </>
  )
}
