import React from 'react'
import { company, readOn } from '@/site/company'
import { photos, type PhotoId } from '@/site/photos'

export const Tel = ({ className, children }: { className?: string; children?: React.ReactNode }) => (
  <a className={className} href={company.phone.href}>
    {children}
    <span className="nb">{company.phone.show}</span>
  </a>
)

export const Mail = ({ className, subject, children }: { className?: string; subject?: string; children?: React.ReactNode }) => (
  <a className={className} href={`mailto:${company.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}>
    {children ?? company.email}
  </a>
)

/** A fact the company has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const Address = () => (
  <address>
    {company.street}
    <br />
    {company.town}
  </address>
)

export const MapLink = () => (
  <a href={company.map}>{company.area} pe hartă</a>
)

export const ContactNote = () => (
  <p className="source">
    Date preluate la {readOn} de pe site-ul firmei, marcat {'©\u00a02010'}. Verificați-le la telefon înainte să veniți.
  </p>
)

export const Photo = ({ id, first, size = [600, 400] }: { id: PhotoId; first?: boolean; size?: [number, number] }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={photos[id]}
    fetchPriority={first ? 'high' : undefined}
    height={size[1]}
    loading={first ? undefined : 'lazy'}
    src={`https://www.mirfo.ro/img/${id}.jpg`}
    width={size[0]}
  />
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)

/** The closing band of every page except Contact. */
export const Ask = ({ title, subject, children }: { title: string; subject: string; children: React.ReactNode }) => (
  <section className="paint">
    <div className="wrap ask">
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
      <div className="buttons">
        <Tel className="button">Sunați: </Tel>
        <Mail className="button plain" subject={subject}>
          Scrieți la {company.email}
        </Mail>
      </div>
    </div>
  </section>
)
