import React from 'react'
import type { Photo } from '../content'

/** A link to another website, marked as such. */
export const Ext = ({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) => (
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
  return (
    <img
      alt={alt ?? photo.alt}
      className={className}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : undefined}
      height={photo.height}
      loading={eager ? undefined : 'lazy'}
      sizes={photo.variants ? sizes : undefined}
      src={photo.url}
      srcSet={photo.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      style={{ objectPosition: photo.focus }}
      width={photo.width}
    />
  )
}

/** The carved wheel at the centre of the institution's emblem. */
export const Wheel = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 100 100">
    <g fill="none" stroke="currentColor">
      <circle cx="50" cy="50" r="40" strokeWidth="17" />
      <path d="M50 12V88M12 50H88" strokeWidth="17" />
    </g>
    <g className="wheel-cut" fill="none" strokeWidth="2.2">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
        <path d="M44 1Q50 9 57 19" key={a} transform={`rotate(${a + 15} 50 50)`} />
      ))}
      <path d="M41 22Q50 25 59 34M41 36Q50 39 59 48M41 52Q50 55 59 64M41 66Q50 69 59 78M20 59Q25 50 34 41M66 59Q71 50 80 41" />
    </g>
  </svg>
)

export const PageHead = ({
  title,
  lead,
  children,
}: {
  title: string
  lead?: string
  children?: React.ReactNode
}) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </div>
)

/** Department contact, the same everywhere it appears. */
export const Facts = ({ rows, big }: { rows: [string, React.ReactNode][]; big?: boolean }) => (
  <dl className={big ? 'facts big' : 'facts'}>
    {rows.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
)
