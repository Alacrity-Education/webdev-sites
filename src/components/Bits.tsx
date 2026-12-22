import React from 'react'
import { company, type Phone } from '@/site/company'

export const Tel = ({ to = company.phone, className, children }: { to?: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

/** A link to a page on another site. */
export const Out = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true">{' '}↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

/** A fact the firm has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const Address = () => (
  <address>
    Str. Constructorului <span className="nb">nr. 3</span>,
    <br />
    Slatina, jud. Olt
  </address>
)

export const MapLink = ({ className }: { className?: string }) => (
  <Out className={className} href={company.map}>
    Căutați adresa pe Google Maps
  </Out>
)

/** The paper chart of an analogue tachograph, drawn for this site. */
export const Chart = ({ alt, eager }: { alt: string; eager?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} height={1000} loading={eager ? 'eager' : 'lazy'} src="/diagrama.svg" width={1000} />
)
