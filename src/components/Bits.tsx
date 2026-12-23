import React from 'react'
import { type Phone, type Place, phones, places } from '@/site/company'
import { type PhotoName, photos } from '@/site/photos'

export const Tel = ({ to, className, children }: { to: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

export const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`}>{to}</a>

/** A link to a page on another site. */
export const Out = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true"> ↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

export const Photo = ({ name }: { name: PhotoName }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img {...photos[name]} alt={photos[name].alt} loading="lazy" />
)

/** A fact the firm has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

/** The three stripes on the firm's sign. */
export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="head">
    <span aria-hidden="true" className="stripes" />
    <div className="wrap">
      <h1>{title}</h1>
      {children}
    </div>
  </div>
)

export const Address = ({ of }: { of: Place }) => (
  <address>
    {places[of].street} <span className="nb">{places[of].no}</span>, Bistrița
  </address>
)

/** Address, hours, phones and map link of one of the two places. */
export const PlaceFacts = ({ of }: { of: Place }) => (
  <dl className="facts">
    <dt>Adresa</dt>
    <dd>
      <Address of={of} />
      <Out href={places[of].map}>Vedeți pe Google Maps</Out>
    </dd>
    <dt>{of === 'shop' ? 'Program' : 'Program service'}</dt>
    <dd>
      Luni–vineri, <span className="nb">{places[of].hours}</span>
      <small>Sunați înainte, mai ales în preajma sărbătorilor.</small>
    </dd>
    {of === 'shop' ? (
      <>
        <dt>Magazin</dt>
        <dd>
          <Tel to={phones.shop} />
        </dd>
      </>
    ) : (
      <>
        <dt>ITP</dt>
        <dd>
          <Tel to={phones.itp} />
        </dd>
        <dt>Service</dt>
        <dd>
          <Tel to={phones.service} />
        </dd>
      </>
    )}
  </dl>
)

const pins = [
  { of: 'service', label: 'ITP și service' },
  { of: 'shop', label: 'Magazin de piese' },
] as const

/** Names from OpenStreetMap, placed like the pins. */
const names = [
  { name: 'Calea Moldovei', x: 78, y: 40 },
  { name: 'Gara Bistrița', x: 38, y: 47 },
  { name: 'Piața Petru Rareș', x: 26, y: 89 },
]

export const TownMap = () => (
  <figure className="map">
    <div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Harta orașului Bistrița: stația ITP și service-ul sunt în partea de nord, magazinul de piese în partea de sud"
        height={714}
        loading="lazy"
        src="/harta.svg"
        width={700}
      />
      {names.map((n) => (
        <span aria-hidden="true" key={n.name} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          {n.name}
        </span>
      ))}
      {pins.map((p) => (
        <a aria-label={`${p.label}, pe Google Maps (pe alt site)`} href={places[p.of].map} key={p.of} style={{ left: `${places[p.of].x}%`, top: `${places[p.of].y}%` }}>
          {p.label}
        </a>
      ))}
    </div>
    <figcaption>
      Hartă: © <a href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</a>
    </figcaption>
  </figure>
)
