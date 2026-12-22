import React from 'react'

import { CONTACT } from '@/utilities/siteMetadata'
import { getCategories } from './data'
import type { LinkItem } from './types'
import { A, Paras, Rich } from './ui'
import { Vehicle } from './Vehicle'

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

const Section: React.FC<{
  id?: string
  title: string
  intro?: string
  tint?: boolean
  children: React.ReactNode
}> = ({ id, title, intro, tint, children }) => (
  <section className={tint ? 'section tint' : 'section'} id={id}>
    <div className="wrap section-grid">
      <div className="section-head">
        <h2>{title}</h2>
        {intro && (
          <p>
            <Rich text={intro} />
          </p>
        )}
      </div>
      <div className="section-body">{children}</div>
    </div>
  </section>
)

/** Front page: the four categories as vehicles on one road, each a link. */
export async function HomeHero(p: { title: string; lead: string; links: LinkItem[] }) {
  const categories = await getCategories()
  return (
    <section className="hero">
      <div className="wrap hero-text">
        <h1>{p.title}</h1>
        <p className="lead">{p.lead}</p>
        <Links links={p.links} />
      </div>
      <ul aria-label="Categoriile pentru care se fac cursuri" className="road">
        {categories.map((c) => (
          <li key={c.code}>
            <A href={`/categorii#${c.code.toLowerCase()}`}>
              <Vehicle code={c.code} />
              <span className="road-label">
                <span className="sr-only">Categoria </span>
                <strong>{c.code}</strong> <span className="road-name">{c.name}</span>
              </span>
            </A>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PageHead(p: { title: string; lead?: string; links?: LinkItem[] }) {
  return (
    <div className="page-head">
      <div className="wrap">
        <nav aria-label="Unde vă aflați" className="crumbs">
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
    </div>
  )
}

type Base = { id?: string; title: string; intro?: string; tint?: boolean }

/** Paragraphs, then a bulleted list, then more paragraphs; all optional. */
export function Prose(
  p: Base & { text?: string[]; list?: string[]; after?: string[]; links?: LinkItem[] },
) {
  return (
    <Section {...p}>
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
    </Section>
  )
}

/** Questions with a short answer and the page that says more. */
export function Answers(p: Base & { items: { q: string; a: string; link: LinkItem }[] }) {
  return (
    <Section {...p}>
      <dl className="answers">
        {p.items.map((i) => (
          <div key={i.q}>
            <dt>{i.q}</dt>
            <dd>
              <p>
                <Rich text={i.a} />
              </p>
              <A href={i.link.href}>{i.link.label}</A>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export async function Categories(p: Base & { note?: string }) {
  const categories = await getCategories()
  return (
    <Section {...p}>
      <ul className="categories">
        {categories.map((c) => (
          <li id={c.code.toLowerCase()} key={c.code}>
            <div className="category-drawing">
              <Vehicle code={c.code} />
            </div>
            <div>
              <h3>
                Categoria {c.code}: {c.name}
              </h3>
              <p>{c.vehicles}</p>
            </div>
          </li>
        ))}
      </ul>
      {p.note && (
        <p className="note">
          <Rich text={p.note} />
        </p>
      )}
    </Section>
  )
}

/** The first cell of a row is its heading. Rows stack on phones. */
export function Table(p: Base & { columns: string[]; rows: string[][]; note?: string }) {
  return (
    <Section {...p}>
      <table className="data">
        <caption className="sr-only">{p.title}</caption>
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
          {p.rows.map(([head, ...cells]) => (
            <tr key={head}>
              <th scope="row">
                <Rich text={head!} />
              </th>
              {cells.map((cell, i) => (
                <td data-label={p.columns[i + 1]} key={i}>
                  <Rich text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {p.note && (
        <p className="note">
          <Rich text={p.note} />
        </p>
      )}
    </Section>
  )
}

export function Documents(p: Base & { items: { name: string; detail?: string }[]; after?: string[] }) {
  return (
    <Section {...p}>
      <ol className="documents">
        {p.items.map((d) => (
          <li key={d.name}>
            <strong>{d.name}</strong>
            {d.detail && (
              <span>
                <Rich text={d.detail} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="note">
        <Paras items={p.after} />
      </div>
    </Section>
  )
}

/** Address, phone and hours; the values live in siteMetadata.ts. */
export function Contact(p: Base & { note?: string }) {
  return (
    <Section {...p}>
      <dl className="contact">
        <div>
          <dt>Telefon și fax</dt>
          <dd>
            <a className="big" href={CONTACT.tel}>
              {CONTACT.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a className="big" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {CONTACT.address.join(', ')}
            <br />
            <A href={CONTACT.map}>Căutați adresa pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>{CONTACT.hours}</dd>
        </div>
      </dl>
      {p.note && (
        <p className="note">
          <Rich text={p.note} />
        </p>
      )}
    </Section>
  )
}
