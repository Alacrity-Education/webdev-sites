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

export const Go = ({ href, children }: { href: string; children: React.ReactNode }) =>
  href.startsWith('/') ? <a href={href}>{children}</a> : <Ext href={href}>{children}</Ext>

/** Something the foundation still has to supply. */
export const Todo = ({ children }: { children: React.ReactNode }) => (
  <span className="todo">De completat: {children}</span>
)

export const Pic = ({
  photo,
  sizes = '100vw',
  eager,
  className,
}: {
  photo: Photo
  sizes?: string
  eager?: boolean
  className?: string
}) => (
  <img
    alt={photo.alt}
    className={className}
    decoding={eager ? 'sync' : 'async'}
    fetchPriority={eager ? 'high' : undefined}
    height={photo.height}
    loading={eager ? undefined : 'lazy'}
    sizes={sizes}
    src={photo.url}
    srcSet={photo.variants.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={{ objectPosition: photo.focus }}
    width={photo.width}
  />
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

/** A list of name and value pairs. */
export const Facts = ({ rows }: { rows: [string, React.ReactNode][] }) => (
  <dl className="facts">
    {rows.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
)
