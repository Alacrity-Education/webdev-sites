import React from 'react'
import { company, type Phone } from '@/site/company'
import { photos, type PhotoName } from '@/site/photos'

export const Tel = ({ to, className, children }: { to: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

export const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`}>{to}</a>

export const Photo = ({ name, eager }: { name: PhotoName; eager?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img {...photos[name]} alt={photos[name].alt} fetchPriority={eager ? 'high' : undefined} loading={eager ? 'eager' : 'lazy'} />
)

/** A link to a page on another site. */
export const Out = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href}>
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

/** A phone number the firm has yet to give for a service. */
export const NoPhone = ({ of }: { of: string }) => (
  <p className="missing">
    <strong>Telefon:</strong> de completat ({of})
  </p>
)

export const Address = () => (
  <address>
    <span className="nb">Str. Plopilor nr. 19</span>, Luduș, <span className="nb">jud. Mureș</span>
  </address>
)

export const Hours = () => (
  <>
    <p>
      Luni–vineri: <span className="nb">8:00–17:00</span>
      <br />
      Pauză de masă: <span className="nb">12:00–13:00</span>
      <br />
      Sâmbătă și duminică: închis
    </p>
    <p className="small">Sunați înainte să veniți, mai ales de sărbători.</p>
  </>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)
