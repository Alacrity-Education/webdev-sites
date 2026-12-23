import Link from 'next/link'
import React from 'react'
import { T } from '../strings'
import type { Company, Lang, Media, Node } from '../types'

/** "într-o" and "s-au" stay whole, and so do short references ("nr. 13") and figures with their unit. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(nr\.|bl\.|ap\.|Sector) (?=\d)/g, '$1\u00a0')
    .replace(/(\d) (?=(?:g\/l|mm|ore|hours|de ani)(?!\p{L}))/gu, '$1\u00a0')

export const A: React.FC<{ href: string; lang?: Lang; className?: string; children: React.ReactNode }> = ({ href, lang = 'ro', className, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
      {href.startsWith('http') && (
        <>
          <span aria-hidden="true" className="ext">
            {'\u2060\u00a0↗'}
          </span>
          <span className="sr"> ({T[lang].external})</span>
        </>
      )}
    </a>
  )

/** A photo linked from the company's site. The originals are small, so none is shown larger than it is. */
export const Photo: React.FC<{ media: Media; lang: Lang; className?: string; eager?: boolean }> = ({ media, lang, className, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={lang === 'ro' ? media.alt : media.altEn} className={className} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)

export const Crumbs: React.FC<{ lang: Lang; trail: { label: string; href: string }[] }> = ({ lang, trail }) => (
  <nav aria-label={T[lang].breadcrumb} className="crumbs">
    <ol>
      {trail.map((c) => (
        <li key={c.href}>
          <Link href={c.href}>{c.label}</Link>
        </li>
      ))}
    </ol>
  </nav>
)

export const PageHead: React.FC<{ title: string; lead?: string; crumbs?: React.ReactNode; aside?: React.ReactNode; children?: React.ReactNode }> = ({ title, lead, crumbs, aside, children }) => (
  <div className="page-head">
    <div className="wrap">
      <div className="page-head-text">
        {crumbs}
        <h1>{joined(title)}</h1>
        {lead && <p className="lead">{joined(lead)}</p>}
        {children}
      </div>
      {aside}
    </div>
  </div>
)

const SWATCH: Record<string, string> = {
  galben: '#f6c31c', yellow: '#f6c31c', roșu: '#c81e2b', red: '#c81e2b', verde: '#4b9b3f', green: '#4b9b3f', maron: '#7a4520', brown: '#7a4520',
  albastru: '#1f66c1', blue: '#1f66c1', negru: '#1b1b1b', black: '#1b1b1b', alb: '#ffffff', white: '#ffffff',
}

/** Product and article text. `level` is the heading level under which it stands. */
export const Body: React.FC<{ nodes: Node[]; level: 2 | 3 }> = ({ nodes, level }) => {
  const deep = nodes.some((n) => 'h' in n && n.h === 2)
  return (
    <>
      {nodes.map((n, i) => {
        if ('h' in n) {
          if (n.h === 4) return <p className="range" key={i}>{n.t}</p>
          const at = level + (deep && n.h === 3 ? 1 : 0)
          const H = `h${at}` as 'h2' | 'h3' | 'h4'
          return <H className={n.h === 2 || !deep ? 'sub' : 'sub sub-2'} key={i}>{joined(n.t)}</H>
        }
        if ('p' in n) return <p key={i}>{joined(n.p)}</p>
        if ('ul' in n)
          return (
            <ul className="dots" key={i}>
              {n.ul.map((t) => (
                <li key={t}>{joined(t)}</li>
              ))}
            </ul>
          )
        return (
          <dl className="spec" key={i}>
            {n.dl.map((d) => {
              const colour = SWATCH[d.l.toLowerCase()]
              return (
                <div key={d.l}>
                  <dt>
                    {colour && <span aria-hidden="true" className="swatch" style={{ background: colour }} />}
                    {d.l}
                  </dt>
                  <dd>{joined(d.t)}</dd>
                </div>
              )
            })}
          </dl>
        )
      })}
    </>
  )
}

export const mailto = (c: Company, subject: string, body?: string) =>
  `mailto:${c.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

/** The same two ways to reach the company at the end of every product page. */
export const Ask: React.FC<{ lang: Lang; company: Company; subject: string }> = ({ lang, company, subject }) => {
  const t = T[lang]
  return (
    <section className="ask">
      <h2>{t.ask}</h2>
      <p>{t.askText}</p>
      <p className="actions">
        <a className="btn" href={company.phone.href}>
          {t.call} {company.phone.label}
        </a>
        <a className="btn btn-line" href={mailto(company, subject, t.offerBody)}>
          {t.write}
        </a>
      </p>
    </section>
  )
}
