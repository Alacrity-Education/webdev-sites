import React from 'react'
import type { Doc, Photo } from '../content'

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
  const v = photo.variants
  return (
    <img
      alt={alt ?? photo.alt}
      className={className}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : undefined}
      height={photo.height}
      loading={eager ? undefined : 'lazy'}
      sizes={v ? sizes : undefined}
      src={photo.url}
      srcSet={v?.map((x) => `${x.url} ${x.width}w`).join(', ')}
      width={photo.width}
    />
  )
}

export const Figure = ({
  photo,
  sizes,
  eager,
}: {
  photo: Photo
  sizes: string
  eager?: boolean
}) => (
  <figure className="shot">
    <Pic eager={eager} photo={photo} sizes={sizes} />
    <figcaption>{photo.caption}</figcaption>
  </figure>
)

/** The curved line that joins the three logos in the institution's own strip. */
export const Arc = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" className={className} preserveAspectRatio="none" viewBox="0 0 104 30">
    <path d="M0 0Q52 41 104 0V6Q52 54 0 6Z" fill="currentColor" />
  </svg>
)

export const PageHead = ({
  title,
  lead,
  logo,
  children,
}: {
  title: string
  lead?: string
  logo?: { src: string; width: number; height: number }
  children?: React.ReactNode
}) => (
  <div className="page-head">
    <div className="wrap page-head-row">
      <div>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
      {logo && <img alt="" className="head-logo" {...logo} />}
    </div>
  </div>
)

export const Docs = ({ items }: { items: Doc[] }) => (
  <ul className="rows">
    {items.map((d) => (
      <li key={d.href}>
        <a href={d.href}>
          {d.label}
          <span className="pdf"> PDF{'\u00a0'}↗</span>
          <span className="vh"> (pe alt site)</span>
        </a>
      </li>
    ))}
  </ul>
)
