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

/** The sun beside the eagle in the institution's emblem. */
export const Sun = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 100 100">
    <path d="M50.0 1.0L56.6 12.6L66.8 4.0L69.0 17.1L81.5 12.5L79.1 25.6L92.4 25.5L85.7 37.0L98.3 41.5L88.0 50.0L98.3 58.5L85.7 63.0L92.4 74.5L79.1 74.4L81.5 87.5L69.0 82.9L66.8 96.0L56.6 87.4L50.0 99.0L43.4 87.4L33.2 96.0L31.0 82.9L18.5 87.5L20.9 74.4L7.6 74.5L14.3 63.0L1.7 58.5L12.0 50.0L1.7 41.5L14.3 37.0L7.6 25.5L20.9 25.6L18.5 12.5L31.0 17.1L33.2 4.0L43.4 12.6Z" fill="currentColor" />
  </svg>
)

/** A photo with its place, date and source underneath. */
export const Fig = ({ photo, children, eager }: { photo: Photo; children: React.ReactNode; eager?: boolean }) => (
  <figure className="fig" style={{ maxWidth: Math.min(photo.width * 1.35, 740) }}>
    <Pic className="shot" eager={eager} photo={photo} sizes="(min-width: 900px) 560px, 92vw" />
    <figcaption>{children}</figcaption>
  </figure>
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
