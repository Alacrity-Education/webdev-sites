import type { ReactNode } from 'react'

import { EMAIL, PHONE } from '@content/company'
import type { Photo } from '@content/photos'

export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
export const nb = (s: string) => s.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{nb(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

/** The two ways to ask for an offer. */
export const Ask = () => (
  <p className="buttons">
    <a className="btn" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de ofertă')}`}>Cereți o ofertă pe e-mail</a>
    <a className="btn btn-line" href={telHref(PHONE)}>Sunați la {nb(PHONE)}</a>
  </p>
)

export const Picture = ({ p, eager, className = '' }: { p: Photo; eager?: boolean; className?: string }) => (
  <img className={className} src={p.url} width={p.width} height={p.height} alt={p.alt} loading={eager ? 'eager' : 'lazy'} style={p.focus ? { objectPosition: p.focus } : undefined} />
)

/** Something the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de firmă.</strong> {children}</p>
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)
