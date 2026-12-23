import type { ReactNode } from 'react'

import { FACEBOOK, MAIL, PHONE, PHONE_HOURS } from '@content/company'
import type { Photo } from '@content/photos'

export const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const solid = (n: string) => n.replaceAll(' ', ' ')

export const Tel = ({ n = PHONE }: { n?: string }) => <a className="tel" href={tel(n)}>{solid(n)}</a>
export const CallButton = () => <a className="btn" href={tel(PHONE)}>Sunați la {solid(PHONE)}</a>
export const Mail = () => <a className="mail" href={`mailto:${MAIL}`}>{MAIL}</a>
export const Facebook = ({ children = 'pagina de Facebook' }: { children?: ReactNode }) => <a href={FACEBOOK}>{children}</a>

/** A fact the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie:</strong> {children}</p>
)

export const Picture = ({ photo, eager, className, sizes = '(max-width: 760px) 92vw, 50vw' }: { photo: Photo; eager?: boolean; className?: string; sizes?: string }) => (
  <img
    className={className}
    src={photo.url}
    srcSet={`${photo.small} 400w, ${photo.url} ${photo.width}w`}
    sizes={sizes}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    style={{ objectPosition: photo.focus }}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
  />
)

/** The yellow stripe with an arrow tip, from under the name in the logo. */
export const Stripe = () => <div className="stripe" aria-hidden="true" />

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
    <Stripe />
  </div>
)

export const PhoneFirst = () => (
  <p className="warn">
    <strong>Orar publicat în 2022.</strong> Se poate schimba. Confirmați ora înainte de drum la <Tel />{' '}
    <span className="nowrap">({PHONE_HOURS})</span> sau pe <Facebook />.
  </p>
)

const body = 'Bună ziua,\n\nAș dori o ofertă pentru transport ocazional.\n\nData și ora plecării:\nLocul plecării:\nDestinația:\nData și ora întoarcerii:\nNumărul de persoane:\nTelefon:\n'
export const OfferMail = () => (
  <a className="btn btn-line" href={`mailto:${MAIL}?subject=${encodeURIComponent('Cerere de ofertă: transport ocazional')}&body=${encodeURIComponent(body)}`}>
    Cereți ofertă prin e-mail
  </a>
)
