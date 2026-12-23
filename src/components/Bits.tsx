import React from 'react'
import { company, prices } from '@/site/company'
import type { Works } from '@/site/works'

export const Tel = ({ className, children }: { className?: string; children?: React.ReactNode }) => (
  <a className={className} href={company.phone.href}>
    {children}
    <span className="nb">{company.phone.show}</span>
  </a>
)

/** A link to a page on another site. */
export const Out = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true"> ↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

/** Something the firm still has to supply. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const Address = () => (
  <address>
    Str. Arinilor <span className="nb">nr. 1C</span>, Gherăiești, Bacău
    <br />
    (fosta Calea Moldovei <span className="nb">nr. 236</span>)
  </address>
)

export const Hours = () => (
  <p>
    Luni–vineri, <span className="nb">08:00–16:30</span>
  </p>
)

export const Prices = ({ show }: { show: (keyof typeof prices)[] }) => (
  <dl className="prices">
    {show.map((k) => (
      <div key={k}>
        <dt>{prices[k].what}</dt>
        <dd>{prices[k].price}</dd>
      </div>
    ))}
  </dl>
)

export const WorkList = ({ works }: { works: Works }) => (
  <div className="works">
    {works.map((w) => (
      <div key={w.title}>
        <h3>{w.title}</h3>
        <ul>
          {w.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)
