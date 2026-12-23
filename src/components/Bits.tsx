import React from 'react'
import { WeekHours } from '@/components/WeekHours'
import { read, type Phone, type Point } from '@/site/company'
import type { Price } from '@/site/prices'

export const Tel = ({ to, className, children }: { to: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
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

/** A fact the firm has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const Address = ({ point }: { point: Point }) => (
  <address>
    <span className="nb">{point.street}</span>, <span className="nb">{point.sector}</span>
  </address>
)

/** One work point: address, telephones, hours. */
export const PointCard = ({ point, children }: { point: Point; children?: React.ReactNode }) => (
  <>
    <h2>{point.street}</h2>
    <p>{point.sector[0].toUpperCase() + point.sector.slice(1)}</p>
    <p className="tel-row">
      <Tel className="button" to={point.phones[0]}>
        Sunați:{' '}
      </Tel>
      <Tel to={point.phones[1]}>
        <span className="sr">Telefon fix: </span>
      </Tel>
    </p>
    <WeekHours hours={point.hours} name={point.name} />
    {children}
  </>
)

export const PriceList = ({ items, caption, label }: { items: Price[]; caption: string; label: string }) => (
  <table className="prices">
    <caption className="sr">{caption}</caption>
    <thead>
      <tr>
        <th scope="col">{label}</th>
        <th scope="col">Preț</th>
      </tr>
    </thead>
    <tbody>
      {items.map((i) => (
        <tr key={i.name}>
          <th scope="row">{i.name}</th>
          <td>{i.price}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

export const PriceNote = ({ children }: { children?: React.ReactNode }) => (
  <p className="source">
    {children} Prețuri de pe autovariant.ro, citite la <span className="nb">{read}</span>; pagina nu spune de când sunt
    valabile. Sunați înainte, pentru prețul de azi.
  </p>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)
