import type { ReactNode } from 'react'

import { ADDRESS, COUNTRIES, EMAIL, MAILTO, PHONE, REQUEST } from '@content/company'

export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
export const OfferButton = () => <a className="btn" href={MAILTO}>Cereți o ofertă pe e-mail</a>

/** Something the company still has to supply. */
export const Gap = ({ children }: { children?: ReactNode }) => (
  <span className="gap">{children ? `${children}: de completat de firmă` : 'De completat de firmă'}</span>
)
export const Phone = () => (PHONE ? <a className="nb" href={`tel:+4${PHONE.replaceAll(' ', '')}`}>{PHONE}</a> : <Gap />)
export const Address = () => (ADDRESS ? <>{ADDRESS}</> : <Gap />)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="wrap page-head">
    <h1>{title}</h1>
    {lead && <p className="lead">{lead}</p>}
  </div>
)

export const RequestList = () => <ul className="request">{REQUEST.map((r) => <li key={r}>{r}</li>)}</ul>

/** The four countries in their real position and proportion, without the ones between them. */
export const CountryMap = () => (
  <svg className="map" viewBox="0 0 1000 531" role="img" aria-label="Contururile celor patru țări: Cehia, Slovacia, Austria și România">
    {COUNTRIES.map((c) => <use key={c.id} href={`/brand/tari.svg#${c.id}`} />)}
    {COUNTRIES.map((c) => <text key={c.id} className={`map-${c.id}`} x={c.x} y={c.y} aria-hidden="true">{c.name}</text>)}
  </svg>
)

/** The plain orange plate carried by vehicles with dangerous goods. */
export const AdrPlate = () => <span className="plate" aria-hidden="true">ADR</span>
