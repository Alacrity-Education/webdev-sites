import type { ReactNode } from 'react'

import { EMAIL, PHONE, PHONE2 } from '@content/company'

export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const nb = (s: string) => s.replaceAll(' ', ' ')

export const Tel = ({ n, className = '' }: { n: string; className?: string }) => (
  <a className={`tel ${className}`} href={telHref(n)}>{nb(n)}</a>
)
export const Phones = () => <><Tel n={PHONE} /> sau <Tel n={PHONE2} /></>
export const CallButton = ({ line }: { line?: boolean }) => (
  <a className={line ? 'btn btn-line' : 'btn'} href={telHref(PHONE)}>Sunați la {nb(PHONE)}</a>
)
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

/** Something the official site does not publish. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <div className="gap"><strong>De completat de firmă.</strong> {children}</div>
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)
