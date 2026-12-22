import Link from 'next/link'
import React from 'react'

export type Action = { label: string; href: string }

/** One link, whichever way it points. Links that leave the site say so. */
export const SmartLink: React.FC<Action & { className?: string; children?: React.ReactNode }> = ({
  label,
  href,
  className,
  children,
}) => {
  const external = /^https?:/.test(href)
  if (external || /^(tel|mailto):/.test(href))
    return (
      <a href={href} className={className} {...(external ? { rel: 'noopener' } : {})}>
        {children ?? label}
        {external && (
          <>
            <span aria-hidden="true">&nbsp;↗</span>
            <span className="sr-only"> (pe alt site)</span>
          </>
        )}
      </a>
    )
  return (
    <Link href={href} className={className}>
      {children ?? label}
    </Link>
  )
}

/** The first link is the filled button, the others are outlined; `quiet` outlines them all. */
export const Actions: React.FC<{ links?: Action[]; quiet?: boolean }> = ({ links, quiet }) =>
  links?.length ? (
    <div className="actions">
      {links.map((l, i) => (
        <SmartLink
          key={l.href}
          {...l}
          className={i === 0 && !quiet ? 'button' : 'button button-quiet'}
        />
      ))}
    </div>
  ) : null

/**
 * Every section of a page. The heading and a sentence stand on the left and the content on the
 * right; `wide` puts the heading above, for cards. `tone: "sky"` tints the band.
 */
export const Section: React.FC<{
  id?: string
  title?: string
  text?: string
  tone?: 'sky'
  wide?: boolean
  children: React.ReactNode
}> = ({ id, title, text, tone, wide, children }) => (
  <section id={id} className={tone === 'sky' ? 'section is-sky' : 'section'}>
    <div className={title && !wide ? 'wrap split' : 'wrap'}>
      {title && (
        <div className={wide ? 'section-head' : undefined}>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
      )}
      {title && !wide ? <div>{children}</div> : children}
    </div>
  </section>
)

/** A short table: what on the left, how much or when on the right. */
export const Rows: React.FC<{
  rows: { label: string; note?: string; value: React.ReactNode; valueNote?: string }[]
}> = ({ rows }) => (
  <dl className="rows">
    {rows.map((r) => (
      <div key={r.label}>
        <dt>
          {r.label}
          {r.note && <small>{r.note}</small>}
        </dt>
        <dd>
          {r.value}
          {r.valueNote && <small>{r.valueNote}</small>}
        </dd>
      </div>
    ))}
  </dl>
)

/** A gap only the school can fill. Shown on purpose, so nobody mistakes it for a fact. */
export const Todo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="todo">
    <strong>De completat de școală:</strong> {children}
  </p>
)
