import type { ReactNode } from 'react'

import { MAIL } from '@content/company'
import type { Photo } from '@content/photos'

export const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
const solid = (n: string) => n.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={tel(n)}>{solid(n)}</a>
export const CallButton = ({ n, children = 'Sună la' }: { n: string; children?: ReactNode }) => (
  <a className="btn" href={tel(n)}><span>{children} <span className="nowrap">{solid(n)}</span></span></a>
)
export const Mail = () => <a className="mail" href={`mailto:${MAIL}`}>{MAIL}</a>

/** A prepared e-mail instead of a form. */
export const AskByMail = ({ subject, lines, children }: { subject: string; lines: string[]; children: ReactNode }) => (
  <a className="btn btn-line" href={`mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Bună ziua,\n\n${lines.map((l) => `${l}:`).join('\n')}\n`)}`}>
    {children}
  </a>
)

/** Something the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie:</strong> {children}</p>
)

export const Picture = ({ photo, eager, className }: { photo: Photo; eager?: boolean; className?: string }) => (
  <img
    className={className}
    src={photo.url}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
  />
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="wrap page-head">
    <h1>{title}</h1>
    {lead && <p className="lead">{lead}</p>}
  </div>
)

/** The stops of a trip, drawn as a line: across on wide screens, down on phones. */
export const Stops = ({ stops, label }: { stops: string[]; label: string }) => (
  <ol className="stops" aria-label={label}>
    {stops.map((s) => <li key={s}><span>{s}</span></li>)}
  </ol>
)

export const Source = ({ page }: { page: { label: string; url: string } }) => (
  <p className="small">Sursa: <a href={page.url}>viltrans.ro, {page.label}</a></p>
)
