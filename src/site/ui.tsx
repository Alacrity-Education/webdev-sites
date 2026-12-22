import Link from 'next/link'
import React from 'react'

import { noBreak } from './text'
import type { Img, LinkItem } from './types'

const isExternal = (href: string) => /^https?:/.test(href)

/** Internal links use the router; external ones carry an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  /^[/#]/.test(href) ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href} rel={isExternal(href) ? 'noopener' : undefined}>
      {children}
      {isExternal(href) && (
        <>
          <span aria-hidden="true" className="ext">
            {'\u00a0↗'}
          </span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  )

/** Inline marks for text fields: [text](url) and **bold**. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
      if (link)
        return (
          <A href={link[2]!} key={i}>
            {noBreak(link[1]!)}
          </A>
        )
      if (part.startsWith('**')) return <strong key={i}>{noBreak(part.slice(2, -2))}</strong>
      return <React.Fragment key={i}>{noBreak(part)}</React.Fragment>
    })}
  </>
)

export const Paras: React.FC<{ items?: string[] }> = ({ items }) => (
  <>
    {items?.map((p) => (
      <p key={p}>
        <Rich text={p} />
      </p>
    ))}
  </>
)

export const Bullets: React.FC<{ items?: string[] }> = ({ items }) =>
  items?.length ? (
    <ul className="bullets">
      {items.map((t) => (
        <li key={t}>
          <Rich text={t} />
        </li>
      ))}
    </ul>
  ) : null

export const Actions: React.FC<{ links?: LinkItem[]; lineOnly?: boolean }> = ({ links, lineOnly }) =>
  links?.length ? (
    <p className="actions">
      {links.map((l, i) => (
        <A className={i || lineOnly ? 'btn btn-line' : 'btn'} href={l.href} key={l.href}>
          {noBreak(l.label)}
        </A>
      ))}
    </p>
  ) : null

/** A fact the school has not published. Visible on purpose. */
export const Todo: React.FC<{ text: string }> = ({ text }) => (
  <p className="todo">
    <strong>De completat:</strong> <Rich text={text} />
  </p>
)

export const Section: React.FC<{
  id?: string
  title?: string
  lead?: string
  children: React.ReactNode
}> = ({ id, title, lead, children }) => (
  <section className="wrap" id={id}>
    {title && (
      <header className="section-head">
        <h2>{noBreak(title)}</h2>
        {lead && (
          <p>
            <Rich text={lead} />
          </p>
        )}
      </header>
    )}
    {children}
  </section>
)

/** Linked photos have one address; the ones kept here come in up to three widths. */
export const Photo: React.FC<{ img: Img; sizes?: string; eager?: boolean; className?: string }> = ({
  img,
  sizes = '100vw',
  eager,
  className,
}) => {
  const set = img.variants && img.variants.length > 1 ? img.variants : undefined
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={img.alt}
      className={className}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={img.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={set ? sizes : undefined}
      src={img.url}
      srcSet={set?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      style={img.focus ? { objectPosition: img.focus } : undefined}
      width={img.width}
    />
  )
}

/** The school's easel: the logo, the 404 page and the frame for a missing photo. */
export const Easel: React.FC<{ className?: string; canvas?: string }> = ({ className, canvas = 'currentColor' }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 48 48">
    <path
      d="M24 3v7M16 33 9 46M32 33l7 13M24 33v9"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="3"
    />
    <path d="M7 10h34v20H7z" fill={canvas} stroke="currentColor" strokeWidth="2" />
    <path d="M5 33h38" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
  </svg>
)
