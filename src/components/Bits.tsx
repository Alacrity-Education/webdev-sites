import React from 'react'
import { company, type Phone } from '@/site/company'

export const Tel = ({ to = company.phone, className, children }: { to?: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

export const Mail = ({ className }: { className?: string }) => (
  <a className={className} href={`mailto:${company.email}`}>
    {company.email}
  </a>
)

/** A link to a page on another site. */
export const Out = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true">{' '}↗</span>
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
    Str. Jiului <span className="nb">nr. 143</span>, <span className="nb">et. 1</span>, <span className="nb">ap. 2</span>
    <br />
    sector 1, București
  </address>
)

export const MapLink = () => <Out href={company.map}>Căutați adresa pe Google Maps</Out>

/** The top of an inner page. */
export const Head = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="head">
    <div className="wrap">
      <h1>{title}</h1>
      {children}
    </div>
  </div>
)

/** How to ask for an offer: the same block at the end of several pages. */
export const Offer = () => (
  <section className="wrap block two">
    <div>
      <h2>Cereți o ofertă</h2>
      <p>Sunați sau scrieți-ne ce lucrare aveți și unde se află.</p>
      <Tel className="big" />
      <Tel className="big" to={company.phone2} />
      <p>
        <Mail />
      </p>
    </div>
    <div>
      <h2>Unde ne găsiți</h2>
      <Address />
      <p>
        <MapLink />
      </p>
      <Missing>programul secretariatului. Sunați înainte să veniți.</Missing>
    </div>
  </section>
)
