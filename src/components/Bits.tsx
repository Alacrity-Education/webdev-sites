import React from 'react'
import { area, phones, published, street, type Phone } from '@/site/company'
import type { PhotoItem } from '@/site/photos'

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

export const Address = () => (
  <address>
    <span className="nb">{street}</span>, <span className="nb">{area}</span>
  </address>
)

export const Photo = ({ photo, first, className }: { photo: PhotoItem; first?: boolean; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={photo.alt}
    className={className}
    fetchPriority={first ? 'high' : undefined}
    height={600}
    loading={first ? undefined : 'lazy'}
    src={photo.src}
    width={800}
  />
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)

/** The published hours. They are old, so the year and the request to phone come first. */
export const Hours = ({ heading }: { heading?: boolean }) => (
  <>
    {heading ? (
      <>
        <h2>Program publicat în {published}</h2>
        <p>Sunați înainte de a veni.</p>
      </>
    ) : (
      <p className="source">Program publicat în {published}. Sunați înainte de a veni.</p>
    )}
    <table className="week">
      <caption className="sr">Program publicat în {published}</caption>
      <thead className="sr">
        <tr>
          <th scope="col">Ziua</th>
          <th scope="col">Orele</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Luni–vineri</th>
          <td className="nb">8:30–18:00</td>
        </tr>
        <tr>
          <th scope="row">Sâmbătă</th>
          <td>
            <span className="nb">9:00–13:00</span>, doar pentru service-⁠ul mobil
          </td>
        </tr>
      </tbody>
    </table>
  </>
)

export const Guarantee = () => (
  <>
    <dl className="terms">
      <div>
        <dt>Cu parbrizul nostru</dt>
        <dd>2 ani</dd>
      </div>
      <div>
        <dt>Cu parbrizul dumneavoastră</dt>
        <dd>4 luni</dd>
      </div>
    </dl>
    <p>Garanția este valabilă dacă montarea parbrizului este făcută de echipele noastre.</p>
    <p className="source">Condiții publicate în {published}. Confirmați-⁠le la telefon înainte de lucrare.</p>
  </>
)

export const CallButton = () => (
  <Tel className="button" to={phones[0]}>
    Sunați:{' '}
  </Tel>
)
