import React from 'react'
import { company, type Phone } from '@/site/company'

export const Tel = ({ to = company.phone, className, children }: { to?: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)
export const Mail = ({ href = `mailto:${company.email}` }: { href?: string }) => <a href={href}>{company.email}</a>

export const Ext = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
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
    {company.street}
    <br />
    {company.village}
    <br />
    {company.county}
  </address>
)
export const MapLink = () => <Ext href={company.map}>Vedeți locul pe hartă</Ext>

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="head">
    <div className="wrap">
      <h1>{title}</h1>
      {children}
    </div>
  </div>
)
/** Heading on the left, text on the right. */
export const Row = ({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) => (
  <section className="row" id={id}>
    <h2>{title}</h2>
    <div className="flow">{children}</div>
  </section>
)
