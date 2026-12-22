import React from 'react'
import type { Lang, News, Photo, Section } from '../content'
import { OFFICIAL } from '../facts'
import { formatDate } from '../lib/dates'

const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const day = (ymd: string, lang: Lang = 'ro') =>
  lang === 'ro' ? formatDate(ymd) : `${Number(ymd.slice(8))} ${EN_MONTHS[Number(ymd.slice(5, 7)) - 1]} ${ymd.slice(0, 4)}`

/** A link to another website, marked as such. */
export const Ext = ({
  href,
  children,
  className,
  lang = 'ro',
}: {
  href: string
  children: React.ReactNode
  className?: string
  lang?: Lang
}) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true">{'\u00a0'}↗</span>
    <span className="vh">{lang === 'ro' ? ' (pe alt site)' : ' (on another website)'}</span>
  </a>
)

/** Something the organisation still has to supply. */
export const Todo = ({ children, lang = 'ro' }: { children: React.ReactNode; lang?: Lang }) => (
  <span className="todo">
    {lang === 'ro' ? 'De completat de ACDB: ' : 'To be supplied by ACDB: '}
    {children}
  </span>
)

export const Pic = ({
  photo,
  sizes = '100vw',
  eager,
  className,
  lang = 'ro',
}: {
  photo: Photo
  sizes?: string
  eager?: boolean
  className?: string
  lang?: Lang
}) => (
  <img
    alt={lang === 'en' ? (photo.altEn ?? '') : photo.alt}
    className={className}
    decoding={eager ? 'sync' : 'async'}
    fetchPriority={eager ? 'high' : undefined}
    height={photo.height}
    loading={eager ? undefined : 'lazy'}
    sizes={photo.variants ? sizes : undefined}
    src={photo.url}
    srcSet={photo.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={photo.focus ? { objectPosition: photo.focus } : undefined}
    width={photo.width}
  />
)

export const PageHead = ({
  title,
  lead,
  up,
  children,
}: {
  title: React.ReactNode
  lead?: string
  /** The page above this one. */
  up?: { label: string; href: string }
  children?: React.ReactNode
}) => (
  <div className="page-head">
    <div className="wrap">
      {up && (
        <p className="up">
          <a href={up.href}>
            <span aria-hidden="true">←{'\u00a0'}</span>
            {up.label}
          </a>
        </p>
      )}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </div>
)

export const Facts = ({ rows }: { rows: [string, React.ReactNode][] }) => (
  <dl className="facts">
    {rows.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
)

export const Bullets = ({ items }: { items: string[] }) => (
  <ul className="bullets">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
)

export const Sections = ({ sections }: { sections: Section[] }) => (
  <>
    {sections.map((s, i) => (
      <section key={s.title || i}>
        {s.title && <h2>{s.title}</h2>}
        {s.p?.map((t) => <p key={t}>{t}</p>)}
        {s.list && <Bullets items={s.list} />}
      </section>
    ))}
  </>
)

/** The one card used everywhere: photo, title, a line of text. */
export const Card = ({
  photo,
  title,
  sub,
  text,
  href,
  external,
  level: H = 'h3',
  lang = 'ro',
  children,
}: {
  photo?: Photo
  title: string
  sub?: React.ReactNode
  text?: string
  href?: string
  external?: boolean
  level?: 'h2' | 'h3'
  lang?: Lang
  children?: React.ReactNode
}) => (
  <li className="card">
    {photo && <Pic lang={lang} photo={photo} sizes="(min-width: 900px) 24rem, (min-width: 600px) 50vw, 100vw" />}
    <H>
      {href ? (
        external ? (
          <Ext href={href} lang={lang}>
            {title}
          </Ext>
        ) : (
          <a href={href}>{title}</a>
        )
      ) : (
        title
      )}
    </H>
    {sub && <p className="sub">{sub}</p>}
    {text && <p>{text}</p>}
    {children}
  </li>
)

export const NewsCard = ({ n, level }: { n: News; level?: 'h2' | 'h3' }) => (
  <Card
    external
    href={`${OFFICIAL}/${n.path}.html`}
    level={level}
    photo={n.photo}
    sub={<time dateTime={n.date}>{day(n.date)}</time>}
    text={n.text}
    title={n.title}
  />
)

export const NewsRows = ({ items }: { items: News[] }) => (
  <ul className="rows">
    {items.map((n) => (
      <li key={n.path}>
        <time dateTime={n.date}>{day(n.date)}</time>
        <div>
          <h3>
            <Ext href={`${OFFICIAL}/${n.path}.html`}>{n.title}</Ext>
          </h3>
          <p>{n.text}</p>
        </div>
      </li>
    ))}
  </ul>
)
