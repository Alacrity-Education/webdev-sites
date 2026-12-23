import type { ReactNode } from 'react'

import { EMAIL, MOBILE } from '@content/company'

export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const nb = (s: string) => s.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{nb(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
export const Call = () => <a className="btn" href={telHref(MOBILE)}>Sunați la {nb(MOBILE)}</a>
export const Write = () => <a className="btn btn-line" href={`mailto:${EMAIL}`}>Scrieți un e⁠-⁠mail</a>

/** Marks a link that leaves this site. */
export const Ext = () => <><span aria-hidden="true">{'\u00a0↗'}</span><span className="sr"> (pe alt site)</span></>

/** Something the company has not published. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de firmă:</strong> {children}</p>
)

export const PageHead = ({ title, lead }: { title: string; lead: string }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
    </div>
  </div>
)

/** Closes the home page and the services page. */
export const Ask = () => (
  <section className="ask">
    <div className="wrap ask-row">
      <h2>Cereți o ofertă</h2>
      <p>Spuneți-ne la telefon sau pe e⁠-⁠mail ce marfă aveți și unde trebuie să ajungă.</p>
      <p className="buttons"><Call /><Write /></p>
    </div>
  </section>
)
