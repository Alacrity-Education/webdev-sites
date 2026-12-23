import React from 'react'
import { company, smart2, type Phone } from '@/site/company'

export const Tel = ({ to, className, children }: { to: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

/** Something the firm still has to supply. */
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

export const Photo = ({ name, alt, width, height }: { name: string; alt: string; width: number; height: number }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} height={height} loading="lazy" src={`/foto/${name}.webp`} width={width} />
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)

/** The band that closes the inner pages. */
export const Call = ({ children }: { children: React.ReactNode }) => (
  <section className="call-band">
    <div className="wrap">
      <h2>{children}</h2>
      <div className="buttons">
        {company.phones.map((p) => (
          <Tel className="button light" key={p.show} to={p} />
        ))}
      </div>
    </div>
  </section>
)

export const Smart2 = () => (
  <>
    <h2>Tahografele smart 2: termene publicate în iunie 2024</h2>
    <p className="source">Sunați pentru a afla ce se aplică azi vehiculului dumneavoastră.</p>
    <ol className="dates">
      {smart2.map((d) => (
        <li key={d.iso}>
          <time dateTime={d.iso}>{d.date}</time>
          <p>{d.text}</p>
        </li>
      ))}
    </ol>
  </>
)

export const Map = () => (
  <figure className="map">
    <a href={company.map}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Hartă: MSA Motors pe Strada Chimiștilor, lângă Calea Stan Vidrighin, fosta Calea Buziașului. Deschide în Google Maps"
        height={520}
        loading="lazy"
        src="/harta.svg"
        width={640}
      />
    </a>
    <figcaption>
      Date hartă: <a href="https://www.openstreetmap.org/copyright">© contribuitorii OpenStreetMap</a>
    </figcaption>
  </figure>
)
