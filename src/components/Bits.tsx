import React from 'react'
import { company, type Phone } from '@/site/company'
import { photos, type PhotoName } from '@/site/photos'

export const Tel = ({ to, className, children }: { to: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

export const Photo = ({ name, sizes, eager }: { name: PhotoName; sizes: string; eager?: boolean }) => {
  const [alt, width, height] = photos[name]
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      fetchPriority={eager ? 'high' : undefined}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={sizes}
      src={`/foto/${name}-${width}.webp`}
      srcSet={width > 520 ? `/foto/${name}-480.webp 480w, /foto/${name}-${width}.webp ${width}w` : undefined}
      width={width}
    />
  )
}

/** A fact the company still has to supply. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const Address = () => (
  <address>
    <span className="nb">{company.street}</span>
    <br />
    {company.area}
    <br />
    {company.town}
  </address>
)

export const MapLink = () => (
  <a className="more" href={company.map}>
    Căutați adresa în Google Maps
  </a>
)

export const Emails = () => (
  <>
    {company.emails.map((e) => (
      <li key={e}>
        <a href={`mailto:${e}`}>{e}</a>
      </li>
    ))}
  </>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)

export const Call = () => (
  <div className="buttons">
    <Tel className="button" to={company.office}>
      Sunați:{' '}
    </Tel>
    <Tel className="button plain" to={company.mobile}>
      Mobil:{' '}
    </Tel>
  </div>
)
