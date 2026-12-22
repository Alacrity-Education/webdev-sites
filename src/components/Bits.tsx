import React from 'react'
import { company, type Phone } from '@/site/company'
import { photos, type PhotoName } from '@/site/photos'

export const Tel = ({ to, className, children }: { to: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

export const Photo = ({ name, sizes, eager, className }: { name: PhotoName; sizes: string; eager?: boolean; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={photos[name]}
    className={className}
    fetchPriority={eager ? 'high' : undefined}
    height={name === 'fata-deschisa' ? 1434 : 643}
    loading={eager ? 'eager' : 'lazy'}
    sizes={sizes}
    src={`/foto/${name}-960.webp`}
    srcSet={`/foto/${name}-480.webp 480w, /foto/${name}-960.webp 960w`}
    width={960}
  />
)

/** A fact the company has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const Hours = () => (
  <>
    <p>
      <strong>Tractări și asistență pe traseu:</strong> <span className="nb">non-stop</span>.
    </p>
    <Missing>programul atelierului și al vânzării de piese. Sunați înainte să veniți.</Missing>
  </>
)

export const Address = () => (
  <address>
    <span className="nb">{company.street}</span>
    <br />
    {company.town}
  </address>
)

export const MapLink = ({ className = 'more' }: { className?: string }) => (
  <a className={className} href={company.map}>
    Căutați adresa în Google Maps
  </a>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)

export const Route = () => (
  <div className="route">
    <ul className="arrows">
      <li>
        <h3>Pe DN1 (E60)</h3>
        <p>Atelierul are adresa chiar pe drumul național, la nr. 1A, în Gilău.</p>
      </li>
      <li>
        <h3>De pe autostradă</h3>
        <p>Atelierul este în Gilău, la ieșirea de pe autostradă.</p>
      </li>
      <li>
        <h3>Cum recunoașteți clădirea</h3>
        <p>
          O hală gri cu trei uși mari și o bandă roșie pe care scrie „Centru de redresare cabine și șasie”, așa cum apare
          în fotografiile din 2012.
        </p>
      </li>
    </ul>
    <Missing>punctul exact pe hartă și indicațiile pentru camioane de la ieșirea de pe autostradă.</Missing>
    <MapLink />
  </div>
)
