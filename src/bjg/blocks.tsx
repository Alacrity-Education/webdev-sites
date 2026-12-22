import React from 'react'

import { CatalogSearch } from './CatalogSearch'
import { getSections } from './data'
import { OpenNow } from './live'
import type { Img, LinkItem, Section } from './types'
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

const Tel: React.FC<{ phone: string }> = ({ phone }) => (
  <a href={`tel:+4${phone.replace(/\D/g, '')}`}>{phone}</a>
)

/* ── Front page ─────────────────────────────────────────────────────────── */

/** `title` holds one line per entry, so the patron's name never breaks mid-quote. */
export function HomeHero(p: { title: string[]; lead: string; image: Img; links: LinkItem[] }) {
  return (
    <section className="hero">
      <Photo className="b-photo" eager img={p.image} sizes="(min-width: 60rem) 56vw, 100vw" />
      <div className="hero-text">
        <h1>
          {p.title.map((line) => (
            <React.Fragment key={line}>
              <span>{line}</span>{' '}
            </React.Fragment>
          ))}
        </h1>
        <p className="lead">{p.lead}</p>
        <CatalogSearch />
        <p className="hero-links">
          {p.links.map((l) => (
            <A href={l.href} key={l.href}>
              {l.label}
            </A>
          ))}
        </p>
      </div>
    </section>
  )
}

const Places: React.FC<{ sections: Section[] }> = ({ sections }) => (
  <ul className="places">
    {sections.map((s) => (
      <li key={s.slug}>
        <A href={`/${s.slug}`}>{s.name}</A>
        <span>{s.street}</span>
        <Tel phone={s.phone} />
      </li>
    ))}
  </ul>
)

/** All four places keep the same hours, so the hours are shown once. */
export async function Visit(p: { title: string; note?: string }) {
  const sections = await getSections()
  return (
    <section className="visit">
      <div className="wrap">
        <div>
          <h2>{p.title}</h2>
          <OpenNow hours={sections[0]!.hours} />
        </div>
        <div>
          <Places sections={sections} />
          {p.note && (
            <p className="small">
              <Rich text={p.note} />
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export function Figures(p: { title: string; intro?: string; items: { value: string; label: string }[] }) {
  return (
    <section className="wrap">
      <Head intro={p.intro} title={p.title} />
      <dl className="figures">
        {p.items.map((i) => (
          <div key={i.label}>
            <dt>{i.label}</dt>
            <dd>{i.value}</dd>
          </div>
        ))}
      </dl>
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
            <A href="/">Prima pagină</A> <span aria-hidden="true">/</span>{' '}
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
  list?: string[]
  image: Img
  links?: LinkItem[]
  /** A cut-out portrait keeps its own outline; a photo is cropped to the book shape. */
  portrait?: boolean
  id?: string
}) {
  return (
    <section className={`wrap split${p.portrait ? ' portrait' : ''}`} id={p.id}>
      <Photo img={p.image} sizes={p.portrait ? '18rem' : undefined} />
      <div>
        <h2>{p.title}</h2>
        <div className="prose">
          <Paras items={p.text} />
          <Items items={p.list} />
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
  links?: LinkItem[]
}) {
  const H = p.title ? 'h3' : 'h2'
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className={`cards cards-${p.items.length % 3 ? 2 : 3}`}>
        {p.items.map((i) => (
          <li className="card" key={i.title}>
            <H>{i.title}</H>
            <Paras items={i.text} />
            {i.links?.map((l) => (
              <p className="card-link" key={l.href}>
                <A href={l.href}>{l.label}</A>
              </p>
            ))}
          </li>
        ))}
      </ul>
      <Links links={p.links} />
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

/** Magazine issues and digitised books: cover, name, and the document behind it. */
export function Covers(p: {
  title?: string
  intro?: string
  id?: string
  items: { title: string; note?: string; href: string; image?: Img }[]
  links?: LinkItem[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="covers">
        {p.items.map((i) => (
          <li key={i.href}>
            {i.image ? (
              <Photo img={{ ...i.image, alt: '' }} />
            ) : (
              <span aria-hidden="true" className="no-cover">
                {i.title}
              </span>
            )}
            <A href={i.href}>{i.title}</A>
            {i.note && <span className="note">{i.note}</span>}
          </li>
        ))}
      </ul>
      <Links links={p.links} />
    </section>
  )
}

/** Books set like the cards of a paper catalogue: author, title, imprint. */
export function Books(p: {
  title: string
  intro?: string
  id?: string
  items: { author?: string; title: string; imprint?: string; href?: string }[]
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <ul className="books">
        {p.items.map((b) => (
          <li key={b.title + b.imprint}>
            {b.author && <strong>{b.author}</strong>}
            {b.href ? <A href={b.href}>{b.title}</A> : <em>{b.title}</em>}
            {b.imprint && <span className="note">{b.imprint}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Timeline(p: { title: string; intro?: string; items: { year: string; text: string }[] }) {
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
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Shows what the official form asks for. There is no server behind this site, so the
 *  only button leads to the form that works. */
export function DemoForm(p: {
  title: string
  id: string
  intro: string
  fields: { label: string; type?: string; long?: boolean; required?: boolean }[]
  official: LinkItem
}) {
  return (
    <section className="wrap" id={p.id}>
      <Head intro={p.intro} title={p.title} />
      <form className="form">
        {p.fields.map((f, i) => {
          const id = `${p.id}-${i}`
          return (
            <p className={f.long ? 'wide' : undefined} key={f.label}>
              <label htmlFor={id}>
                {f.label}
                {f.required && ' (obligatoriu)'}
              </label>
              {f.long ? <textarea id={id} rows={4} /> : <input id={id} type={f.type ?? 'text'} />}
            </p>
          )
        })}
        <div className="wide">
          <p className="todo">
            Acest formular este doar un model și nu trimite nimic. Pentru a scrie bibliotecii, folosiți
            formularul oficial sau e-mailul{' '}
            <a href="mailto:bibliotecagr@yahoo.com">bibliotecagr@yahoo.com</a>.
          </p>
          <Links links={[p.official]} />
        </div>
      </form>
    </section>
  )
}

/* ── The four places; content/sections feeds all of these ───────────────── */

/** Address, phone and hours next to what one section offers. */
export async function SectionInfo(p: { slug: string; list: string[] }) {
  const s = (await getSections()).find((x) => x.slug === p.slug)
  if (!s) throw new Error(`SectionInfo: no section "${p.slug}"`)
  return (
    <section className="wrap section-info">
      <div>
        <h2>Ce găsiți aici</h2>
        <div className="prose">
          <Items items={p.list} />
        </div>
      </div>
      <dl className="facts">
        <dt>Program</dt>
        <dd>
          <OpenNow hours={s.hours} />
        </dd>
        <dt>Adresa</dt>
        <dd>
          {s.street}, Giurgiu
          <br />
          <A href={s.map}>Vezi pe hartă</A>
        </dd>
        <dt>Telefon</dt>
        <dd>
          <Tel phone={s.phone} />
        </dd>
        <dt>E-mail</dt>
        <dd>
          <a href="mailto:bibliotecagr@yahoo.com">bibliotecagr@yahoo.com</a>
        </dd>
      </dl>
    </section>
  )
}

export async function Contacts() {
  const sections = await getSections()
  return (
    <section aria-label="Secțiile bibliotecii" className="wrap">
      <ul className="contacts">
        {sections.map((s) => (
          <li key={s.slug}>
            <h2>
              <A href={`/${s.slug}`}>{s.name}</A>
            </h2>
            <p>
              {s.street}
              <br />
              <A href={s.map}>Vezi pe hartă</A>
            </p>
            <p>
              Tel. <Tel phone={s.phone} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
