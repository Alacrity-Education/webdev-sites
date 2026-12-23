import type { ReactNode } from 'react'

import { branches, DISPATCH, OFFICIAL, PHONE, READ, TRACK } from '@content/company'

const hard = (s: string) => s.replaceAll(' ', '\u00a0')
export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const Tel = ({ n = PHONE }: { n?: string }) => <a className="tel" href={telHref(n)}>{hard(n)}</a>
export const Mail = ({ to = DISPATCH }: { to?: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>

/** A link that leaves this prototype. */
export const Ext = ({ href, className, children }: { href: string; className?: string; children: ReactNode }) => (
  <a className={className} href={href}>
    {children}<span aria-hidden="true">{'\u00a0'}↗</span><span className="hidden"> (pe alt site)</span>
  </a>
)
export const TrackButton = ({ className = 'btn' }: { className?: string }) => (
  <Ext className={className} href={TRACK}>Urmărește expediția</Ext>
)

/** Something the official site does not publish. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <div className="gap"><strong>De completat de companie.</strong> {children}</div>
)

/** Where prices, times and figures come from. */
export const Source = ({ page, name, children }: { page: string; name?: string; children?: ReactNode }) => (
  <p className="source">
    {children}{children ? ' ' : ''}Sursa: <a href={OFFICIAL + page}>{name ?? `transilvaniapost.ro/${page}`}</a>, citită la{' '}
    <span className="nowrap">{READ}</span>.
  </p>
)

/** Title band of the inner pages. */
export const Head = ({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) => (
  <div className="head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </div>
)

export const Branches = ({ level = 3 }: { level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <div className="branches">
      {branches.map((b) => (
        <div className="branch" id={b.id} key={b.id}>
          <H>{b.town}</H>
          <p>{b.street}<br /><Ext href={b.map}>Caută adresa pe Google Maps</Ext></p>
          <dl className="lines">
            <div><dt>Telefon</dt><dd>{b.phones.map((n) => <span className="row" key={n}><Tel n={n} /></span>)}</dd></div>
            <div><dt>Orar</dt><dd>luni-vineri, <span className="nowrap">{b.hours}</span></dd></div>
            <div><dt>E-mail</dt><dd>{b.mails.map((m) => <span className="row" key={m}><Mail to={m} /></span>)}</dd></div>
          </dl>
        </div>
      ))}
    </div>
  )
}
