import type { ReactNode } from 'react'

import { MAIL, type Photo, PHONE } from '@content/company'

const hard = (s: string) => s.replaceAll(' ', '\u00a0')
const TEL = `tel:+4${PHONE.replaceAll(' ', '')}`

export const Tel = () => <a className="tel" href={TEL}>{hard(PHONE)}</a>
export const Mail = () => <a className="nowrap" href={`mailto:${MAIL}`}>{MAIL}</a>
export const Buttons = () => (
  <p className="buttons">
    <a className="btn" href={TEL}>Sunați: <b className="nowrap">{hard(PHONE)}</b></a>
    <a className="btn btn-line" href={`mailto:${MAIL}?subject=${encodeURIComponent('Cerere de ofertă')}`}>Scrieți un e-mail</a>
  </p>
)

/** Something the company has not published yet. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie:</strong> {children}</p>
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

export const Picture = ({ p }: { p: Photo }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className="photo" src={p.url} width={p.width} height={p.height} alt={p.alt} loading="lazy" />
)

/** The way to an offer, at the end of every page. */
export const Offer = () => (
  <section className="offer section">
    <div className="wrap">
      <h2>Cereți o ofertă</h2>
      <p className="intro">Spuneți-ne ce aveți de transportat sau de săpat, unde și când.</p>
      <Buttons />
    </div>
  </section>
)
