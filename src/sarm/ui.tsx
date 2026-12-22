import Link from 'next/link'
import React from 'react'
import { fmt } from './fmt'
import type { Img, LinkItem } from './types'

/** Photos are linked from sarm.ro, at the one size published there. */
export const Picture: React.FC<{ image: Img; eager?: boolean; alt?: string }> = ({ image, eager, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    width={image.width}
    height={image.height}
    alt={alt ?? image.alt}
    style={image.focus ? { objectPosition: image.focus } : undefined}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
)

const isExternal = (href: string) => /^https?:/.test(href)

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  /^(https?:|mailto:|#)/.test(href) ? (
    <a href={href} className={className}>
      {children}
      {isExternal(href) && (
        <>
          <span aria-hidden="true">{' '}↗</span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  )

/** Inline marks allowed in content strings: **bold**, *italic*, [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{fmt(part.slice(2, -2))}</strong>
      if (part.startsWith('*') && part.length > 2) return <em key={i}>{fmt(part.slice(1, -1))}</em>
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link)
        return (
          <A key={i} href={link[2]!}>
            {fmt(link[1]!)}
          </A>
        )
      return fmt(part)
    })}
  </>
)

export const Actions: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
  links?.length ? (
    <ul className="actions">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <A href={l.href} className="button">
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  ) : null

/** The motif: the meteor of the society's logo. */
export const Meteor = () => (
  <svg className="meteor" viewBox="0 0 656 476" width="132" height="96" fill="currentColor" aria-hidden="true">
    <path d="M566 355L556 371L2 35L32 2ZM488 354L546.3 355.5L527 332L560.2 340.4L572 290L585.4 339.2L654 290L600.3 352.6L641 351L603.4 372.8L649 421L589.9 392.4L584 424L572.5 397L544 474L558.4 392.6L520 417L545.3 375.8Z" />
  </svg>
)
