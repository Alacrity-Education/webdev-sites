import React from 'react'
import { company, details } from '@/site/company'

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

/** A fact the firm has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const Address = () => (
  <address>
    <span className="nb">{company.street}</span>, <span className="nb">{company.city}</span>
  </address>
)

/** The car's details as a job sheet, with the two ways to send them. */
export const Sheet = ({ title }: { title: string }) => (
  <div className="sheet">
    <ul aria-label={title}>
      {details.map((d) => (
        <li key={d}>{d}</li>
      ))}
    </ul>
    <div className="buttons">
      <Tel className="button">Sunați: </Tel>
      <a className="button plain" href={company.emailWithDetails}>
        E-⁠mail cu aceste date
      </a>
    </div>
  </div>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)
