import type { ReactNode } from 'react'

import { FAX, MAIL, PHONE, PHONE2, PORTAL, READ } from '@content/company'
import type { Photo } from '@content/photos'
import { stations } from '@content/stations'

const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export const Tel = ({ n, className = '' }: { n: string; className?: string }) => (
  <a className={`tel ${className}`} href={tel(n)}>{n.replaceAll(' ', ' ')}</a>
)
export const CallButton = ({ n = PHONE, children = 'Sună' }: { n?: string; children?: ReactNode }) => (
  <a className="btn" href={tel(n)}>{children} <span className="nowrap">{n.replaceAll(' ', ' ')}</span></a>
)
export const Mail = ({ to = MAIL.contact }: { to?: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>
export const Phones = () => <><Tel n={PHONE} />, <Tel n={PHONE2} /> sau <Tel n={FAX} /></>

/** Something the official site does not publish. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <div className="gap"><strong>De completat de companie.</strong> {children}</div>
)
export const TimesGap = () => (
  <Gap>
    Orele de plecare și de sosire, zilele de circulație și prețurile biletelor nu sunt publicate pe site-ul oficial.
    Întrebați înainte de drum la <Phones />.
  </Gap>
)

export function Picture({ photo, sizes, eager, className }: { photo: Photo; sizes?: string; eager?: boolean; className?: string }) {
  return (
    <img
      className={className}
      src={photo.url}
      srcSet={photo.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      sizes={photo.variants ? sizes : undefined}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      style={{ objectPosition: photo.focus }}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
    />
  )
}

export const PageHead = ({ title, lead, trail }: { title: string; lead?: ReactNode; trail?: { label: string; href: string } }) => (
  <div className="page-head">
    <div className="wrap">
      {trail && <p className="trail"><a href={trail.href}>{trail.label}</a></p>}
      <h1>{title.replaceAll(' – ', ' – ')}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)

/** The page a fact comes from, with the date it carries. `also` holds further undated pages. */
export const Source = ({ url, dated = 'pagină nedatată', also }: { url: string; dated?: string; also?: string[] }) =>
  also ? (
    <p className="small">
      Surse: {[url, ...also].map((u) => <span key={u}><a href={u}>{short(u)}</a>, </span>)}pagini nedatate, citite la {READ}.
    </p>
  ) : (
    <p className="small">Sursa: <a href={url}>{short(url)}</a>, {dated}, citită la {READ}.</p>
  )

export const Booking = () => (
  <>
    <p>Sunați la <Phones /> sau scrieți la <Mail to={MAIL.booking} />.</p>
    <p>
      Compania are și un portal de rezervări, pe un site separat. Dacă nu găsiți acolo traseul, sunați.
      Cu rezervare sau bilet cumpărat anticipat, veniți cu cel puțin <strong>20 de minute</strong> înainte de plecare.
    </p>
    <p className="buttons">
      <CallButton />
      <a className="btn btn-line" href={PORTAL}>Portalul de rezervări<span aria-hidden="true"> ↗</span><span className="sr"> (pe alt site)</span></a>
    </p>
  </>
)

export const Places = () => (
  <ul className="places">
    {stations.map((s) => (
      <li key={s.town}>
        <h3>{s.town}</h3>
        <p><strong>{s.name}</strong><br />{s.address}</p>
        {s.more && <p>{s.more}</p>}
        <p>Confirmați la <Tel n={PHONE} />.</p>
        <p className="small"><a href={s.source}>{short(s.source)}</a>, {s.dated}</p>
      </li>
    ))}
  </ul>
)
