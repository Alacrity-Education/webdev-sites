import React from 'react'
import { company } from '@/site/company'

export const Tel = ({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) => (
  <a className={className} href={company.phone.href}>
    {children}
    <span className="nb">{company.phone.show}</span>
  </a>
)

export const Address = () => (
  <address>
    {company.street}
    <br />
    {company.town}
  </address>
)

export const MapLink = ({ className }: { className?: string }) => (
  <a className={className} href={company.map}>
    Vedeți adresa în Google Maps
  </a>
)

/** A fact or picture the company has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

/** Where the fresh paint stops: five passes of the spray gun, each ending a little further or shorter. */
export const Edge = () => (
  <svg aria-hidden="true" className="edge" preserveAspectRatio="none" viewBox="0 0 112 500">
    <path
      d="M0 0H52a50 50 0 0 1 0 100H40a50 50 0 0 1 0 100H60a50 50 0 0 1 0 100H34a50 50 0 0 1 0 100H46a50 50 0 0 1 0 100H0z"
      fill="currentColor"
    />
  </svg>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="head">
    <div className="head-text">
      <h1>{title}</h1>
      {children}
      <Edge />
    </div>
  </div>
)
