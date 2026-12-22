import React from 'react'
import type { Photo } from '../content'

/** A link to another website, marked as such. */
export const Ext = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true">{'\u00a0'}↗</span>
    <span className="vh"> (pe alt site)</span>
  </a>
)

/** Something the institution still has to supply. */
export const Todo = ({ children }: { children: React.ReactNode }) => (
  <span className="todo">De completat: {children}</span>
)

export function Pic({
  photo,
  sizes = '100vw',
  eager,
  alt,
  className,
}: {
  photo: Photo
  sizes?: string
  eager?: boolean
  alt?: string
  className?: string
}) {
  // Our own copies come in several widths; linked photos have at most one smaller copy.
  const small = photo.sizes?.small
  const set = photo.variants ?? (small ? [small, photo] : [])
  return (
    <img
      alt={alt ?? photo.alt}
      className={className}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : undefined}
      height={photo.height}
      loading={eager ? undefined : 'lazy'}
      sizes={set.length > 1 ? sizes : undefined}
      src={photo.url}
      srcSet={set.length > 1 ? set.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
      style={photo.focus ? { objectPosition: photo.focus } : undefined}
      width={photo.width}
    />
  )
}

/** The eight-pointed star repeated under the cornice of Casa Goangă. */
export const Star = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 100 100">
    <path
      d="M50.0 1.0L64.2 15.8L84.6 15.4L84.2 35.8L99.0 50.0L84.2 64.2L84.6 84.6L64.2 84.2L50.0 99.0L35.8 84.2L15.4 84.6L15.8 64.2L1.0 50.0L15.8 35.8L15.4 15.4L35.8 15.8ZM50.0 9.0L61.9 21.4L79.0 21.0L78.6 38.1L91.0 50.0L78.6 61.9L79.0 79.0L61.9 78.6L50.0 91.0L38.1 78.6L21.0 79.0L21.4 61.9L9.0 50.0L21.4 38.1L21.0 21.0L38.1 21.4Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)

export const PageHead = ({ title, lead, children }: { title: string; lead?: string; children?: React.ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </div>
)
