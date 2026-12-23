import type { ReactNode } from 'react'

import { EMAIL, HOURS, PHONE, REQUEST } from '@content/company'
import type { Photo } from '@content/photos'
import { offer } from '@/site/menu'

export const telHref = (n: string) => `tel:${n.replaceAll(' ', '')}`
export const nb = (s: string) => s.replaceAll(' ', ' ')
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de ofertă transport')}&body=${encodeURIComponent(REQUEST.map((r) => `${r}: `).join('\r\n'))}`

export const Tel = () => <a className="tel" href={telHref(PHONE)}>{nb(PHONE)}</a>
export const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
export const Call = () => <a className="btn btn-line" href={telHref(PHONE)}>Sunați: {nb(PHONE)}</a>
export const Offer = () => <a className="btn" href={offer.href}>{offer.label}</a>
export const Write = () => <a className="btn" href={mailto}>Scrieți un e-mail</a>
export const Hours = () => <>{nb(HOURS)}. Confirmați ziua și ora la telefon.</>

/** Something the company has not published yet. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de firmă:</strong> {children}</p>
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1 className="plate">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)

export const Pic = ({ photo: p, sizes }: { photo: Photo; sizes: string }) => (
  <figure className="pic">
    <img src={p.src} srcSet={`${p.small} 768w, ${p.src} 1600w`} sizes={sizes} width={p.width} height={p.height} alt={p.alt} loading="lazy" />
    <figcaption>{p.caption}</figcaption>
  </figure>
)

/** The closing block of every page that describes what the company does. */
export const OfferBand = () => (
  <section className="band">
    <div className="wrap section offer-band">
      <div>
        <h2>Aveți ceva de transportat?</h2>
        <p>Spuneți-ne ce încărcătură aveți, cât măsoară și cântărește, de unde pleacă și unde ajunge.</p>
      </div>
      <p className="buttons"><Offer /><Call /></p>
    </div>
  </section>
)
