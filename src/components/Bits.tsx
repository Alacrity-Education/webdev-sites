import type { ReactNode } from 'react'

import { COUNTY, type Department, HOURS, TOWN } from '@content/company'

const hard = (s: string) => s.replaceAll(' ', '\u00a0')
export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{hard(n)}</a>
export const CallButton = ({ n, line, children }: { n: string; line?: boolean; children: ReactNode }) => (
  <a className={line ? 'btn btn-line' : 'btn'} href={telHref(n)}><span>{children}</span> <b className="nowrap">{hard(n)}</b></a>
)

/** Something the company has not published yet. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie:</strong> {children}</p>
)

export const Head = ({ title, lead, children, drawing }: {
  title: string; lead: ReactNode; children?: ReactNode; drawing?: ReactNode
}) => (
  <div className="head">
    <div className="wrap head-row">
      <div className="head-text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      {drawing && <div className="stand">{drawing}</div>}
    </div>
  </div>
)

/** Phone, address and hours of one department. */
export const DepartmentFacts = ({ d }: { d: Department }) => (
  <dl className="facts">
    <div><dt>{d.phoneLabel}</dt><dd className="facts-tel"><Tel n={d.phone} /></dd></div>
    {d.street && (
      <>
        <div>
          <dt>Adresă</dt>
          <dd>
            {d.street}<br />{TOWN}, {COUNTY}<br />
            <a href={d.map}>Caută adresa pe hartă<span className="sr"> ({d.name}, Google Maps)</span></a>
          </dd>
        </div>
        <div><dt>Program</dt><dd><span className="nowrap">{HOURS}</span><br /><small>Sunați înainte de a veni.</small></dd></div>
      </>
    )}
  </dl>
)
