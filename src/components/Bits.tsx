import type { ReactNode } from 'react'

import { EMAIL, OFFICE, OFFICIAL, PAGE_DATE, READ } from '@content/company'
import type { Photo } from '@content/photos'

const hard = (s: string) => s.replaceAll(' ', ' ')
export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{hard(n)}</a>
export const Mail = ({ to = EMAIL }: { to?: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>
export const CallButton = ({ n, children }: { n: string; children: ReactNode }) => (
  <a className="btn" href={telHref(n)}>{children} <span className="nowrap">{hard(n)}</span></a>
)
export const OfficePhones = () => <><Tel n={OFFICE[0]} /> sau <Tel n={OFFICE[1]} /></>

/** Something the official site does not publish. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <div className="gap"><strong>De completat de companie.</strong> {children}</div>
)

/** Where prices, hours and figures come from, and whom to ask before relying on them. */
export const Source = ({ page, children }: { page: string; children?: ReactNode }) => (
  <p className="source">
    {children}{children ? ' ' : ''}Sursa: <a href={OFFICIAL + page}>alitrans.ro/{page}</a>, pagină datată{' '}
    <span className="nowrap">{PAGE_DATE}</span>, citită la <span className="nowrap">{READ}</span>.
  </p>
)

export const Picture = ({ photo, eager }: { photo: Photo; eager?: boolean }) => (
  <img
    src={photo.url}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    style={{ objectPosition: photo.focus }}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
  />
)

/** First screen of every page: title and what to do on the left, one photograph on the right. */
export const Head = ({ title, lead, photo, children, className = '' }: {
  title: string; lead: ReactNode; photo?: Photo; children?: ReactNode; className?: string
}) => (
  <div className={`head ${photo ? '' : 'head-plain'} ${className}`}>
    <div className="wrap head-row">
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      {photo && <Picture photo={photo} eager />}
    </div>
  </div>
)
