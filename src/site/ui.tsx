import Link from 'next/link'
import React from 'react'

import type { Img, LinkItem } from './types'

const isExternal = (href: string) => /^https?:/.test(href)

/** Internal links use the router; external ones carry an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  href.startsWith('/') || href.startsWith('#') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href} rel={isExternal(href) ? 'noopener' : undefined}>
      {children}
      {isExternal(href) && (
        <>
          <span aria-hidden="true" className="ext">
            ↗
          </span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  )

/** Keeps "dintr-un", "să-i" and "trim. IV" on one line. */
const glue = (s: string) =>
  s.replace(/(\p{L})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060').replace(/\btrim\. /g, 'trim.\u00a0')

/** Inline marks for text fields: [text](url), **bold**, {{De completat: …}}. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\{\{[^}]+\}\})/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
      if (link)
        return (
          <A className={link[2]!.startsWith('tel:') ? 'nowrap' : undefined} href={link[2]!} key={i}>
            {glue(link[1]!)}
          </A>
        )
      if (part.startsWith('**')) return <strong key={i}>{glue(part.slice(2, -2))}</strong>
      if (part.startsWith('{{'))
        return (
          <mark className="placeholder" key={i}>
            {part.slice(2, -2)}
          </mark>
        )
      return <React.Fragment key={i}>{glue(part)}</React.Fragment>
    })}
  </>
)

export const Paras: React.FC<{ items?: string[] }> = ({ items }) => (
  <>
    {items?.map((p, i) => (
      <p key={i}>
        <Rich text={p} />
      </p>
    ))}
  </>
)

export const Photo: React.FC<{ img: Img; eager?: boolean; className?: string }> = ({
  img,
  eager,
  className,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={img.alt}
    className={className}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={img.height}
    loading={eager ? 'eager' : 'lazy'}
    src={img.url}
    width={img.width}
  />
)

/** The first link is the filled button, the others are outlined. */
export const Links: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
  links?.length ? (
    <p className="actions">
      {links.map((l, i) => (
        <A className={i === 0 ? 'btn' : 'btn btn-line'} href={l.href} key={l.href}>
          {l.label}
        </A>
      ))}
    </p>
  ) : null

export const Head: React.FC<{ title?: string; intro?: string }> = ({ title, intro }) =>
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

/** "0242 316 757" as a phone link. */
export const Tel: React.FC<{ n: string }> = ({ n }) => (
  <a className="nowrap" href={`tel:+4${n.replace(/\D/g, '')}`}>
    {n}
  </a>
)
