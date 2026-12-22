import type { ReactNode } from 'react'

import { formatDate } from '@/site/dates'
import type { Photo as PhotoData } from '@/site/data'
import { glue } from '@/site/glue'

/** A photo linked from the theatre's own website. */
export const Photo = ({ photo, eager, className, alt }: { photo: PhotoData; eager?: boolean; className?: string; alt?: string }) => (
  <img
    className={className}
    src={photo.url}
    width={photo.width}
    height={photo.height}
    alt={alt ?? photo.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
)

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className} rel="noopener">
    {typeof children === 'string' ? glue(children) : children}
    <span aria-hidden="true">{'\u00a0'}↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

/** Something the theatre still has to supply. */
export const Missing = ({ children }: { children: ReactNode }) => <span className="missing">De completat: {children}</span>

export const Star = () => (
  <svg className="star" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path fill="currentColor" d="M12 1l2.9 7.6 8.1.4-6.3 5.1 2.1 7.9L12 17.500l-6.800 4.500 2.100-7.900L1 9l8.100-.4z" />
  </svg>
)

export const PageHead = ({ title, lead, up }: { title: string; lead?: ReactNode; up?: { href: string; label: string } }) => (
  <div className="page-head">
    <div className="wrap">
      {up && <p className="up"><a href={up.href}>‹ {up.label}</a></p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{typeof lead === 'string' ? glue(lead) : lead}</p>}
    </div>
  </div>
)

export const NewsCard = ({ news, level = 3 }: { news: { slug: string; date: string; title: string; photo: PhotoData }; level?: 2 | 3 }) => {
  const H = level === 2 ? 'h2' : 'h3'
  return (
    <article className="card">
      <div className="card-photo"><Photo photo={news.photo} alt="" /></div>
      <div className="card-text">
        <H><a href={`/noutati/${news.slug}`}>{news.title}</a></H>
        <p><time dateTime={news.date}>{formatDate(news.date)}</time></p>
      </div>
    </article>
  )
}

/** Dated links to documents and articles on other pages. */
export const LinkList = ({ items }: { items: { date: string; title: string; url: string; note?: string }[] }) => (
  <ul className="link-list">
    {items.map((i) => (
      <li key={i.url + i.title}>
        <time dateTime={i.date}>{formatDate(i.date)}</time>
        <span><Ext href={i.url}>{i.title}</Ext>{i.note && <small>{i.note}</small>}</span>
      </li>
    ))}
  </ul>
)
