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
    <a className={className} href={href} {...(isExternal(href) ? { rel: 'noopener' } : {})}>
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

/** Inline marks for text fields: [text](url), **bold**, {{De completat: …}}. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\{\{[^}]+\}\})/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
      if (link)
        return (
          <A href={link[2]!} key={i}>
            {link[1]}
          </A>
        )
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      if (part.startsWith('{{'))
        return (
          <mark className="placeholder" key={i}>
            {part.slice(2, -2)}
          </mark>
        )
      return <React.Fragment key={i}>{part}</React.Fragment>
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

/** `variants` become the srcset, so a card never loads the full-width file. */
export const Photo: React.FC<{ img: Img; sizes?: string; eager?: boolean; className?: string }> = ({
  img,
  sizes = '100vw',
  eager,
  className,
}) => {
  const set = [...(img.variants ?? []), { url: img.url, width: img.width }].sort(
    (a, b) => a.width - b.width,
  )
  const many = set.length > 1
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={img.alt}
      className={className}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={img.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={many ? sizes : undefined}
      src={img.url}
      srcSet={many ? set.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
      style={img.focus ? { objectPosition: img.focus } : undefined}
      width={img.width}
    />
  )
}

/** The six-petal rosette of the Centrul Cultural „Bucovina” emblem, redrawn:
 *  a circle, six arcs through its centre and six between its points. */
export const Rosette: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 100 100">
    <use href="/rosette.svg#r" />
  </svg>
)
