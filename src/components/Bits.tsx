import type { ReactNode } from 'react'

import { EMAIL, HOURS, PHONE } from '@content/company'

export const telHref = `tel:+4${PHONE.replaceAll(' ', '')}`
export const nb = (s: string) => s.replaceAll(' ', ' ')

export const Tel = () => <a className="nowrap" href={telHref}>{nb(PHONE)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
export const Call = () => <a className="btn btn-line" href={telHref}>Sună la {nb(PHONE)}</a>
export const Hours = () => <span className="nowrap">{HOURS}</span>

/** Something the firm still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de firmă:</strong> {children}</p>
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)
