import type { ReactNode } from 'react'

import { EMAIL, OFFICIAL, PHONE, READ } from '@content/company'

const phone = PHONE.replaceAll(' ', '\u00a0')
export const TEL = `tel:+4${PHONE.replaceAll(' ', '')}`
const DRAFT = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de transport')}&body=${encodeURIComponent('Marfa:\r\nDe la:\r\nPână la:\r\nData:\r\nTelefon:\r\n')}`

export const Tel = () => <a className="tel" href={TEL}>{phone}</a>
export const Mail = ({ to = EMAIL }: { to?: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>

/** The two ways to ask for a transport: a call, or an e-mail with the headings already written. */
export const Ask = () => (
  <p className="buttons">
    <a className="btn" href={TEL}>Sunați la <span className="tel">{phone}</span></a>
    <a className="btn btn-line" href={DRAFT}>Scrieți un e-mail</a>
  </p>
)

/** Something the official site does not publish or does not say clearly. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie.</strong> {children}</p>
)

export const Source = ({ page, children }: { page: string; children?: ReactNode }) => (
  <p className="source">
    {children}{children ? ' ' : ''}Sursa: <a href={OFFICIAL + page}>transexpresprompt.ro/{page}</a>, citită la{' '}
    <span className="nowrap">{READ}</span>.
  </p>
)

export const Specs = ({ rows }: { rows: [string, string][] }) => (
  <dl className="specs">
    {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
  </dl>
)

/** Head of the inner pages, closed by the road of the logo seen as a strip. */
export const Head = ({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) => (
  <div className="head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {children}
    </div>
    <div className="lane" aria-hidden="true" />
  </div>
)
