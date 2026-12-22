import type { ReactNode } from 'react'

import { EMAIL, LANDLINE, MOBILE, READ, REZBIL } from '@content/company'
import type { Photo } from '@content/photos'

const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`

export const Tel = ({ n, className = '' }: { n: string; className?: string }) => (
  <a className={`tel ${className}`} href={tel(n)}>{n.replaceAll(' ', '\u00a0')}</a>
)
export const CallButton = ({ n = MOBILE, children = 'Sună' }: { n?: string; children?: ReactNode }) => (
  <a className="btn" href={tel(n)}>{children} <span className="nowrap">{n.replaceAll(' ', '\u00a0')}</span></a>
)
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

/** Something the official site does not publish. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <div className="gap"><strong>De completat de companie.</strong> {children}</div>
)

export const DaysGap = () => (
  <Gap>
    Zilele de circulație și prețurile biletelor nu sunt publicate pe site-ul oficial. Întrebați înainte de drum la{' '}
    <Tel n={MOBILE} /> sau <Tel n={LANDLINE} />.
  </Gap>
)

export function Picture({ photo, sizes, eager, className }: { photo: Photo; sizes: string; eager?: boolean; className?: string }) {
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

export const PageHead = ({ title, lead, trail, children }: { title: string; lead?: ReactNode; trail?: { label: string; href: string }; children?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      {trail && <p className="trail"><a href={trail.href}>{trail.label}</a></p>}
      <h1>{title.replaceAll(' – ', '\u00a0– ')}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </div>
)

export const Booking = () => (
  <>
    <p>
      Rezervările se fac cu cel puțin <strong>24 de ore înainte</strong>, telefonic la <Tel n={MOBILE} /> sau{' '}
      <Tel n={LANDLINE} />. Pentru cursele Berezeni – Brașov – Sibiu și Huși – Bârlad – Brașov, site-ul oficial
      indică și aplicația mobilă RezBil.
    </p>
    <p className="buttons">
      <CallButton />
      <a className="btn btn-line" href={REZBIL.site}>Aplicația RezBil</a>
    </p>
  </>
)

export const ReadOn = ({ source }: { source: string }) => (
  <p className="small">
    Orar citit la {READ} pe <a href={source}>{source.replace('https://', '')}</a>. Numele stațiilor sunt scrise aici cu diacritice.
  </p>
)
