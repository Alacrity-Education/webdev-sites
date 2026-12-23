import type { ReactNode } from 'react'

import { EMAIL, FAX, PHONE, REQUEST } from '@content/company'
import type { Photo } from '@content/photos'

export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{n}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

/** The company's logo in one colour, as on its signs. */
export const Logo = () => (
  <svg className="logo" viewBox="0 0 1928 1147" aria-hidden="true"><use href="/brand/logo.svg#logo" /></svg>
)

export const Buttons = () => (
  <p className="buttons">
    <a className="btn btn-call" href={telHref(PHONE)}>Sunați <span className="tel">{PHONE}</span></a>
    <a className="btn btn-line" href={REQUEST}>Cereți ofertă pe e-⁠mail</a>
  </p>
)

export const Phones = () => (
  <dl className="phones">
    <div className="first"><dt>Telefon</dt><dd><Tel n={PHONE} /></dd></div>
    <div><dt>E-mail</dt><dd><Mail /></dd></div>
    <div><dt>Fax</dt><dd><span className="tel">{FAX}</span></dd></div>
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

/** What an enquiry should contain; the e-mail button opens a message with the same headings. */
export const Offer = () => (
  <section className="section wrap split" aria-labelledby="oferta">
    <div>
      <h2 id="oferta">Cereți o ofertă</h2>
      <p>Sunați-⁠ne sau scrieți-⁠ne ce aveți de trimis ori de vămuit.</p>
      <Buttons />
    </div>
    <div>
      <h3>Ce să ne spuneți</h3>
      <ul className="lines">
        <li>serviciul: transport, vamă, Intrastat sau curierat</li>
        <li>marfa, greutatea și dimensiunile ei</li>
        <li>de unde pleacă și unde trebuie să ajungă</li>
        <li>data la care aveți nevoie de serviciu</li>
        <li>firma și un telefon de contact</li>
      </ul>
    </div>
  </section>
)
