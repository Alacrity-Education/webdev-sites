import React from 'react'

import { getNews, getSections } from './data'
import { feeText, formatDate, noBreak, slugify } from './text'
import type { Img, LinkItem, NewsDoc, SectionDoc } from './types'
import { A, Actions, Bullets, Enescu, Paras, Photo, Rich, Section, Todo } from './ui'

const HALF = '(min-width: 60rem) 50vw, 100vw'

export const Hero: React.FC<{ title: string; lead: string; links: LinkItem[] }> = ({ title, lead, links }) => (
  <div className="hero">
    <div className="wrap">
      <div>
        <h1>{noBreak(title)}</h1>
        <p className="lead">{noBreak(lead)}</p>
        <Actions links={links} />
      </div>
      <Enescu />
    </div>
  </div>
)

export const PageHead: React.FC<{ title: string; lead?: string; image?: Img; links?: LinkItem[] }> = ({
  title,
  lead,
  image,
  links,
}) => (
  <div className={image ? 'wrap page-head with-photo' : 'wrap page-head'}>
    <div>
      <h1>{noBreak(title)}</h1>
      {lead && (
        <p className="lead">
          <Rich text={lead} />
        </p>
      )}
      <Actions links={links} />
    </div>
    {image && <Photo eager img={image} sizes={HALF} />}
  </div>
)

/** The four fields, each with a photo and the way to its sections. */
export const Domains: React.FC<{
  title: string
  lead?: string
  items: { title: string; text: string; href: string; image: Img }[]
}> = ({ title, lead, items }) => (
  <Section lead={lead} title={title}>
    <ul className="domains">
      {items.map((d) => (
        <li key={d.title}>
          <Photo img={d.image} sizes="(min-width: 60rem) 25vw, (min-width: 34rem) 50vw, 100vw" />
          <h3>
            <A href={d.href}>{d.title}</A>
          </h3>
          <p>{noBreak(d.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Every section of one place, one table for each field. */
export const SectionTables: React.FC<{ where: SectionDoc['where'] }> = async ({ where }) => {
  const rows = (await getSections()).filter((s) => s.where === where)
  const domains = [...new Set(rows.map((s) => s.domain))]
  return (
    <>
      {domains.map((d) => (
        <Section id={slugify(d)} key={d} title={d}>
          <table className="data sections">
            <thead>
              <tr>
                <th scope="col">Secția</th>
                <th scope="col">{where === 'sediu' ? 'Profesori coordonatori' : 'Coordonator'}</th>
                <th scope="col">Durata</th>
                <th scope="col">Ore pe săptămână</th>
                <th scope="col">Taxa pe an</th>
              </tr>
            </thead>
            <tbody>
              {rows
                .filter((s) => s.domain === d)
                .map((s) => (
                  <tr key={s.slug}>
                    <th scope="row">
                      <A href={`/sectii/${s.slug}`}>{s.name}</A>
                    </th>
                    <td data-label="Coordonare">{s.teachers.map((t) => t.name).join(', ') || 'de completat'}</td>
                    <td data-label="Durata">{noBreak(`${s.years} ani`)}</td>
                    <td data-label="Ore pe săptămână">{noBreak(s.hours)}</td>
                    <td data-label="Taxa pe an">{noBreak(feeText(s.fee))}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </Section>
      ))}
    </>
  )
}

export const Split: React.FC<{
  id?: string
  title: string
  image: Img
  flip?: boolean
  paragraphs?: string[]
  list?: string[]
  links?: LinkItem[]
}> = ({ id, title, image, flip, paragraphs, list, links }) => (
  <section className={flip ? 'wrap split flip' : 'wrap split'} id={id}>
    <Photo img={image} sizes={HALF} />
    <div>
      <h2>{noBreak(title)}</h2>
      <div className="prose">
        <Paras items={paragraphs} />
        <Bullets items={list} />
      </div>
      <Actions lineOnly links={links} />
    </div>
  </section>
)

export const Works: React.FC<{ id?: string; title: string; lead?: string; images: Img[]; links?: LinkItem[] }> = ({
  id,
  title,
  lead,
  images,
  links,
}) => (
  <Section id={id} lead={lead} title={title}>
    <ul className="works">
      {images.map((img) => (
        <li key={img.id}>
          <Photo img={img} sizes="(min-width: 48rem) 25vw, 50vw" />
        </li>
      ))}
    </ul>
    <Actions lineOnly links={links} />
  </Section>
)

export const Facts: React.FC<{ id?: string; title: string; items: { term: string; text: string }[]; note?: string }> = ({
  id,
  title,
  items,
  note,
}) => (
  <Section id={id} title={title}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.term}>
          <dt>{noBreak(f.term)}</dt>
          <dd>
            <Rich text={f.text} />
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="small">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

export const Steps: React.FC<{ title: string; lead?: string; items: { title: string; text: string }[]; links?: LinkItem[]; todo?: string }> = ({
  title,
  lead,
  items,
  links,
  todo,
}) => (
  <Section lead={lead} title={title}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{noBreak(s.title)}</h3>
          <p>
            <Rich text={s.text} />
          </p>
        </li>
      ))}
    </ol>
    {todo && <Todo text={todo} />}
    <Actions lineOnly links={links} />
  </Section>
)

export const Prose: React.FC<{
  id?: string
  title: string
  paragraphs?: string[]
  quote?: string
  list?: string[]
  todo?: string
  links?: LinkItem[]
}> = ({ id, title, paragraphs, quote, list, todo, links }) => (
  <Section id={id} title={title}>
    <div className="prose">
      <Paras items={paragraphs} />
      {quote && (
        <blockquote>
          <Rich text={quote} />
        </blockquote>
      )}
      <Bullets items={list} />
      {todo && <Todo text={todo} />}
    </div>
    <Actions lineOnly links={links} />
  </Section>
)

export const Table: React.FC<{ id?: string; title: string; head: string[]; rows: string[][]; note?: string }> = ({
  id,
  title,
  head,
  rows,
  note,
}) => (
  <Section id={id} title={title}>
    <table className="data">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...cells]) => (
          <tr key={first}>
            <th scope="row">
              <Rich text={first!} />
            </th>
            {cells.map((c, i) => (
              <td data-label={head[i + 1]} key={head[i + 1]}>
                {noBreak(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="small">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

const Docs: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <ul className="docs">
    {items.map((d) => (
      <li key={d.href + d.label}>
        <A href={d.href}>{noBreak(d.label)}</A>
        {d.note && <span>{noBreak(d.note)}</span>}
      </li>
    ))}
  </ul>
)

/** A long public-interest page: a list of its parts, then each part with its documents. */
export const DocSections: React.FC<{
  jump?: boolean
  sections: { id: string; title: string; paragraphs?: string[]; list?: string[]; docs?: LinkItem[]; todo?: string }[]
}> = ({ sections, jump = true }) => (
  <div className={jump ? 'wrap doc-page' : 'wrap'}>
    {jump && (
      <nav aria-label="Pe această pagină" className="jump">
        <ul>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{noBreak(s.title)}</a>
            </li>
          ))}
        </ul>
      </nav>
    )}
    <div>
      {sections.map((s) => (
        <section className="doc-section" id={s.id} key={s.id}>
          <h2>{noBreak(s.title)}</h2>
          <div className="prose">
            <Paras items={s.paragraphs} />
            <Bullets items={s.list} />
          </div>
          {s.docs && <Docs items={s.docs} />}
          {s.todo && <Todo text={s.todo} />}
        </section>
      ))}
    </div>
  </div>
)

const Entries: React.FC<{ items: NewsDoc[] }> = ({ items }) => (
  <ul className="entries">
    {items.map((n) => (
      <li key={n.id}>
        <p className="when">{n.when ? noBreak(n.when) : <time dateTime={n.date}>{formatDate(n.date)}</time>}</p>
        <div>
          <h3>{noBreak(n.title)}</h3>
          {n.text && (
            <p>
              <Rich text={n.text} />
            </p>
          )}
          <p>
            <A href={n.href}>{n.linkLabel ?? 'Pagina de pe site-ul oficial'}</A>
          </p>
        </div>
      </li>
    ))}
  </ul>
)

export const NewsList: React.FC<{ title: string; count: number; links?: LinkItem[] }> = async ({ title, count, links }) => (
  <Section title={title}>
    <Entries items={(await getNews()).slice(0, count)} />
    <Actions lineOnly links={links} />
  </Section>
)

export const NewsPage: React.FC<{ kind: NewsDoc['kind']; id: string; title: string; links?: LinkItem[] }> = async ({
  kind,
  id,
  title,
  links,
}) => (
  <Section id={id} title={title}>
    <Entries items={(await getNews()).filter((n) => n.kind === kind)} />
    <Actions lineOnly links={links} />
  </Section>
)

/** Teachers by section, from the section files. */
export const Staff: React.FC<{ where: SectionDoc['where']; title: string }> = async ({ where, title }) => (
  <Section title={title}>
    <dl className="facts">
      {(await getSections())
        .filter((s) => s.where === where)
        .map((s) => (
          <div key={s.slug}>
            <dt>
              <A href={`/sectii/${s.slug}#coordonare`}>{s.name}</A>
            </dt>
            <dd>
              {s.teachers.length
                ? s.teachers.map((t) => (t.role ? `${t.name} (${t.role})` : t.name)).join(', ')
                : 'de completat'}
            </dd>
          </div>
        ))}
    </dl>
  </Section>
)

export const ContactCard: React.FC<{
  title?: string
  image: Img
  rows: { term: string; text: string }[]
  note?: string
  links?: LinkItem[]
}> = ({ title, image, rows, note, links }) => (
  <section className="wrap split contact-card">
    <Photo img={image} sizes={HALF} />
    <div>
      {title && <h2>{title}</h2>}
      <dl className="details">
        {rows.map((r) => (
          <div key={r.term}>
            <dt>{r.term}</dt>
            <dd>
              <Rich text={r.text} />
            </dd>
          </div>
        ))}
      </dl>
      {note && (
        <p className="small">
          <Rich text={note} />
        </p>
      )}
      <Actions lineOnly links={links} />
    </div>
  </section>
)
