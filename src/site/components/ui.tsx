import React from 'react'
import type { Church, Item, Photo } from '../content'
import type { Doc } from '../facts'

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
  const s = photo.small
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
      style={photo.focus ? { objectPosition: photo.focus } : undefined}
      width={photo.width}
    />
  )
}

const lozenge = (x: number, y: number) =>
  [3, 5, 7, 9, 9, 9, 7, 5, 3].map((w, i) => `M${x + (9 - w) / 2} ${y + i}h${w}v1h-${w}z`).join('')

/** The three cross-stitch lozenges at the centre of the institution's emblem. */
export const Stitch = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" className={className} shapeRendering="crispEdges" viewBox="0 0 19 16">
    <path d={lozenge(5, 0)} fill="#fbb900" />
    <path d={lozenge(0, 7)} fill="#db2226" />
    <path d={lozenge(10, 7)} fill="#323d85" />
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

/** Rows that lead to the official website. */
export const Docs = ({ items }: { items: Doc[] }) => (
  <ul className="rows">
    {items.map((d) => (
      <li key={d.href}>
        <Ext href={d.href}>{d.label}</Ext>
        {d.note && <span className="note">{d.note}</span>}
      </li>
    ))}
  </ul>
)

/** Cover shown whole, or a plain cover with the title where the original cannot be shown. */
export const Cover = ({ item, level = 3 }: { item: Item; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <li className="cover">
      <a href={item.href}>
        <span className="cover-pic">
          {item.photo ? (
            <Pic alt="" photo={item.photo} />
          ) : (
            <span aria-hidden="true" className="cover-plain">
              <Stitch />
              {item.title}
            </span>
          )}
        </span>
        <H>
          {item.title}
          <span aria-hidden="true">{'\u00a0'}↗</span>
        </H>
        <span className="vh"> (pe site-ul oficial)</span>
      </a>
      <p className="note">{item.sub}</p>
      {item.pdf && (
        <p>
          <a className="pdf" href={item.pdf}>
            Citește PDF<span className="vh">: {item.title}</span>
          </a>
        </p>
      )}
    </li>
  )
}

export const ChurchCard = ({ c, level = 3 }: { c: Church; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <li className="church">
      <a href={c.href}>
        <span className="church-pic">
          {c.photo ? <Pic alt="" photo={c.photo} /> : <Stitch className="church-none" />}
        </span>
        <H>
          {c.sat}
          <span aria-hidden="true">{'\u00a0'}↗</span>
        </H>
        <span className="vh"> (pe site-ul oficial)</span>
      </a>
      <p className="note">
        {c.an}
        {c.comuna && `, comuna ${c.comuna}`}
      </p>
      <p>{c.text}</p>
    </li>
  )
}
