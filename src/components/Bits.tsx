import React from 'react'
import { company, type Phone } from '@/site/company'
import { photos, type PhotoName } from '@/site/photos'

export const Tel = ({ to, className, children }: { to: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

export const Photo = ({ name, eager }: { name: PhotoName; eager?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img {...photos[name]} alt={photos[name].alt} fetchPriority={eager ? 'high' : undefined} loading={eager ? 'eager' : 'lazy'} />
)

/** A link to a page on another site. */
export const Out = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true"> ↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

/** A fact the firm has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const Hours = () => (
  <>
    <Missing>programul service-⁠ului, al stației ITP și al vânzării de piese.</Missing>
    <p>Sunați înainte să veniți.</p>
  </>
)

export const Address = () => (
  <address>
    Pitești, autostrada A1, <span className="nb">km 107</span>,
    <br />
    ieșirea Catanele
  </address>
)

export const MapLink = () => (
  <Out className="more" href={company.map}>
    Vedeți locul pe Google Maps
  </Out>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)
