import React from 'react'
import type { Show } from './content'
import { formatDate, href, T, type Lang } from './i18n'
import { Pic } from './Pic'

export const Ext = ({ lang, href, children, className }: { lang: Lang; href: string; children: React.ReactNode; className?: string }) => (
  <a href={href} className={className} rel="noopener">
    {children}
    <span aria-hidden="true">{'\u00a0↗'}</span>
    <span className="sr"> {T[lang].external}</span>
  </a>
)

/** Something the theatre still has to supply. */
export const Todo = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <p className="todo">
    <strong>{T[lang].todo}</strong> {children}
  </p>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <header className="head">
    <div className="wrap">
      <h1>{title}</h1>
      {children && <div className="lead">{children}</div>}
    </div>
  </header>
)

export const Section = ({ title, id, tint, children }: { title?: string; id?: string; tint?: boolean; children: React.ReactNode }) => (
  <section id={id} className={tint ? 'section tint' : 'section'}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  </section>
)

export const Docs = ({ lang, items }: { lang: Lang; items: [string, string][] }) => (
  <ul className="docs">
    {items.map(([label, url]) => (
      <li key={label}>
        <Ext lang={lang} href={url}>
          {label}
        </Ext>
      </li>
    ))}
  </ul>
)

/** The theatre's poster, or the title on a flat colour where no poster file was available. */
export const Poster = ({ show, lang, sizes, eager }: { show: Show; lang: Lang; sizes: string; eager?: boolean }) =>
  show.poster ? (
    <div className="poster">
      <Pic photo={show.poster} sizes={sizes} eager={eager} alt="" />
    </div>
  ) : (
    <div className="poster plain" data-tone={show.id % 3} aria-hidden="true">
      <span className="plain-title">{show.title[lang]}</span>
      <span>{show.by[lang]}</span>
    </div>
  )

export const Cards = ({ shows, lang, level = 2 }: { shows: Show[]; lang: Lang; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2'
  return (
    <ul className="cards">
      {shows.map((s) => (
        <li key={s.slug} className="card">
          <Poster show={s} lang={lang} sizes="(min-width: 1024px) 270px, (min-width: 640px) 30vw, 45vw" />
          <H>
            <a href={href(lang, s.archive ? 'archive' : 'shows', s.slug)}>{s.title[lang]}</a>
          </H>
          <p>{s.by[lang]}</p>
          <p className="soft">
            {T[lang].premiere}: {formatDate(lang, s.premiere[0]!)}
          </p>
        </li>
      ))}
    </ul>
  )
}
