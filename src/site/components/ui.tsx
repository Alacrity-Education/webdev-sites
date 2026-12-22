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
  const s = photo.sizes.small
  return (
    <img
      alt={alt ?? photo.alt}
      className={className}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : undefined}
      height={photo.height}
      loading={eager ? undefined : 'lazy'}
      sizes={s ? sizes : undefined}
      src={photo.url}
      srcSet={s ? `${s.url} ${s.width}w, ${photo.url} ${photo.width}w` : undefined}
      width={photo.width}
    />
  )
}

/** The three lozenges at the centre of the institution's emblem. */
export const Eyes = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 96 56">
    <path d="M16 4Q34 28 16 52Q-2 28 16 4Z" fill="var(--eye-1, #203978)" />
    <path d="M48 0Q70 28 48 56Q26 28 48 0Z" fill="#ffd602" />
    <path d="M80 4Q98 28 80 52Q62 28 80 4Z" fill="#c42430" />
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
