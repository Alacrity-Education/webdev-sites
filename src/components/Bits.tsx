import type { ReactNode } from 'react'

import { AS_OF, EMAIL, LANDLINE, MOBILE } from '@content/company'
import type { Photo } from '@content/photos'

export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const nb = (s: string) => s.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{nb(n)}</a>
export const CallButton = () => <a className="btn" href={telHref(MOBILE)}>Sunați la {nb(MOBILE)}</a>
export const Mail = ({ subject, children }: { subject?: string; children?: ReactNode }) => (
  <a className="mail" href={`mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}>{children ?? EMAIL}</a>
)

/** Something the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de firmă.</strong> {children}</p>
)

/** Stands above services, vehicles and routes, which date from 2011. */
export const Confirm = ({ children }: { children: ReactNode }) => (
  <p className="confirm">{children} Sunați înainte la <Tel n={MOBILE} /> sau <Tel n={LANDLINE} />.</p>
)
export const Year = () => <span className="year">în {AS_OF}</span>

export const Picture = ({ photo, eager }: { photo: Photo; eager?: boolean }) => (
  <img
    src={photo.url}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    style={photo.focus ? { objectPosition: photo.focus } : undefined}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
  />
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)
