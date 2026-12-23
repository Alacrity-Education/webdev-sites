import type { ReactNode } from 'react'

import { EMAIL, FAX, MOBILE, ORDER, PHONE } from '@content/company'
import type { Photo } from '@content/photos'

export const Tel = ({ n }: { n: string }) => (
  <a className="tel" href={`tel:+4${n.replaceAll(' ', '')}`}>{n}</a>
)
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

export const OrderButtons = () => (
  <p className="buttons">
    <a className="btn" href={`tel:+4${PHONE.replaceAll(' ', '')}`}>Sunați <span className="tel">{PHONE}</span></a>
    <a className="btn btn-line" href={ORDER}>Scrieți un e-⁠mail</a>
  </p>
)

export const Phones = () => (
  <dl className="phones">
    <div><dt>Telefon</dt><dd><Tel n={PHONE} /></dd></div>
    <div><dt>Mobil</dt><dd><Tel n={MOBILE} /></dd></div>
    <div><dt>Fax</dt><dd><span className="tel">{FAX}</span></dd></div>
    <div><dt>E-mail</dt><dd><Mail /></dd></div>
  </dl>
)

/** Something the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie:</strong> {children}</p>
)

export const Picture = ({ photo, eager }: { photo: Photo; eager?: boolean }) => (
  <img src={photo.url} width={photo.width} height={photo.height} alt={photo.alt} loading={eager ? 'eager' : 'lazy'} />
)

export const Head = ({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) => (
  <div className="head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {children}
    </div>
  </div>
)

/** The band that closes every page: how to order. */
export const Order = () => (
  <section className="order" aria-labelledby="comanda">
    <div className="wrap order-row">
      <div>
        <h2 id="comanda">Comandați un transport</h2>
        <p>Vă răspundem 24 de ore din 24, cu informații sau pentru o comandă, oriunde în Europa.</p>
        <p>Pregătiți locul și data încărcării, destinația, marfa cu greutatea și dimensiunile ei și un număr de telefon.</p>
        <p className="buttons"><a className="btn btn-white" href={ORDER}>Trimiteți comanda pe e-⁠mail</a></p>
      </div>
      <Phones />
    </div>
  </section>
)
