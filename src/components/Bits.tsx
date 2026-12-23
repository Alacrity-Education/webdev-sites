import type { ReactNode } from 'react'

import { EMAIL, PHONE, PHONE_ROUTES } from '@content/company'

export const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const nb = (n: string) => n.replaceAll(' ', ' ')

export const Tel = ({ n, className = '' }: { n: string; className?: string }) => (
  <a className={`tel ${className}`} href={tel(n)}>{nb(n)}</a>
)
export const CallButton = ({ n = PHONE, line }: { n?: string; line?: boolean }) => (
  <a className={line ? 'btn btn-line' : 'btn'} href={tel(n)}>Sunați la <span className="nowrap">{nb(n)}</span></a>
)
export const Mail = ({ to = EMAIL }: { to?: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>

/** The request to phone, above every list of departures. The year stands beside each route. */
export const Confirm = () => (
  <p className="sub">Orare din 2013 și 2022. Confirmați ora de plecare înainte de drum: <Tel n={PHONE} /> sau <Tel n={PHONE_ROUTES} />.</p>
)

/** Something the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie.</strong> {children}</p>
)

export const PageHead = ({ title, lead, trail }: { title: string; lead?: ReactNode; trail?: { label: string; href: string } }) => (
  <div className="page-head">
    <div className="wrap">
      {trail && <p className="trail"><a href={trail.href}>{trail.label}</a></p>}
      <h1>{title.replaceAll(' – ', ' – ')}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)
