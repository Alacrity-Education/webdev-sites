import type { ReactNode } from 'react'

import { MAIL, PHONE } from '@content/company'

export const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
/** Keeps a number on one line. */
export const solid = (n: string) => n.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={tel(n)}>{solid(n)}</a>
export const CallButton = ({ n = PHONE, className = 'btn' }: { n?: string; className?: string }) => (
  <a className={className} href={tel(n)}>Sunați la&nbsp;{solid(n)}</a>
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

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)

export const Star = () => (
  <svg className="star" aria-hidden="true" viewBox="0 0 24 24" width="26" height="26">
    <path d="M12 1.6l3.1 6.8 7.4.8-5.5 5 1.5 7.3L12 17.8l-6.5 3.7L7 14.2l-5.5-5 7.4-.8z" />
  </svg>
)

export const Source = ({ page }: { page: { label: string; url: string } }) => (
  <p className="small">Sursa: <a href={page.url}>copiltrans.ro, {page.label}</a></p>
)
