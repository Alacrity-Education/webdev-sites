import type { ReactNode } from 'react'

import { EMAIL, MOBILE, OFFICE } from '@content/company'
import type { Photo } from '@content/photos'

export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const nb = (s: string) => s.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{nb(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
export const Call = ({ n = MOBILE, line }: { n?: string; line?: boolean }) => (
  <a className={line ? 'btn btn-line' : 'btn'} href={telHref(n)}>Sunați la {nb(n)}</a>
)

/** Something the company has not published. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de firmă:</strong> {children}</p>
)

export const Pic = ({ photo, eager, className }: { photo: Photo; eager?: boolean; className?: string }) => (
  <img
    className={className} src={photo.url} width={photo.width} height={photo.height} alt={photo.alt}
    loading={eager ? 'eager' : 'lazy'} style={photo.focus ? { objectPosition: photo.focus } : undefined}
  />
)

export const PageHead = ({ title, lead, up }: { title: string; lead?: ReactNode; up?: { href: string; label: string } }) => (
  <div className="page-head">
    <div className="wrap">
      {up && <p className="up"><a href={up.href}>{up.label}</a></p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)

/** The band that closes every page: how to ask for an offer. */
export const OfferBand = ({ title = 'Aveți marfă de trimis?', children }: { title?: string; children?: ReactNode }) => (
  <section className="offer">
    <div className="wrap offer-row">
      <div>
        <h2>{title}</h2>
        <p>{children ?? <>Trimiteți traseul, datele, felul mărfii și cantitatea. Pe mobil răspundem 24 de ore din 24, la birou la <Tel n={OFFICE} />.</>}</p>
      </div>
      <p className="buttons"><a className="btn" href="/cerere-oferta">Cere ofertă</a><Call line /></p>
    </div>
  </section>
)
