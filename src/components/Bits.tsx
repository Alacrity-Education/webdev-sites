import type { ReactNode } from 'react'

import { EMAIL, PHONE } from '@content/company'

export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const nb = (s: string) => s.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{nb(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
export const CallButton = ({ line }: { line?: boolean }) => (
  <a className={line ? 'btn btn-line' : 'btn'} href={telHref(PHONE)}>Sunați la {nb(PHONE)}</a>
)
/** Something the firm still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <span className="gap"><strong>De completat de firmă:</strong> {children}</span>
)
export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head wrap">
    <h1>{title}</h1>
    {lead && <p className="lead">{lead}</p>}
  </div>
)
