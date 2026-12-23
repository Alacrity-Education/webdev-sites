import type { ReactNode } from 'react'

import { EMAIL, MOBILE, OFFICIAL, PAGE_DATES, PHONE, READ } from '@content/company'
import type { Photo } from '@content/photos'
import type { Price } from '@content/prices'

const hard = (s: string) => s.replaceAll(' ', ' ')
export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{hard(n)}</a>
export const Mail = ({ to = EMAIL }: { to?: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>
export const Reception = () => <><Tel n={PHONE} /> sau <Tel n={MOBILE} /></>
export const CallButton = ({ n = PHONE, children = 'Sunați la' }: { n?: string; children?: ReactNode }) => (
  <a className="btn" href={telHref(n)}><span>{children} <span className="nowrap">{hard(n)}</span></span></a>
)
/** A page or document on the official site. */
export const Ext = ({ to, children }: { to: string; children: ReactNode }) => (
  <a href={to.startsWith('http') ? to : OFFICIAL + to}>
    {children}<span aria-hidden="true">{'\u00a0'}↗</span><span className="hidden"> ({to.startsWith('http') ? 'pe alt site' : 'pe site-ul oficial'})</span>
  </a>
)

/** Something the official site does not publish. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <div className="gap"><strong>De completat de complex.</strong> {children}</div>
)

/** Where hours, prices and figures come from, and from when. */
export const Source = ({ page = '', children }: { page?: string; children?: ReactNode }) => (
  <p className="source">
    {children}{children ? ' ' : ''}Sursa: <a href={OFFICIAL + page}>{page ? `delmadi.ro/${page}` : 'delmadi.ro, prima pagină'}</a>,
    modificată la <span className="nowrap">{PAGE_DATES[page]}</span>, citită la <span className="nowrap">{READ}</span>.
  </p>
)
/** For the opening hours and the price list, which share one official page. */
export const PriceSource = () => (
  <Source>
    Programul și tarifele nu au o dată proprie pe site-ul oficial. Sumele sunt în lei. Înainte de vizită, sunați la <Reception />.
  </Source>
)

export const Picture = ({ photo, eager }: { photo: Photo; eager?: boolean }) => (
  <img
    src={photo.url}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    style={{ objectPosition: photo.focus }}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
  />
)

export const Prices = ({ items }: { items: Price[] }) => (
  <dl className="prices">
    {items.map((p) => (
      <div key={p.label + (p.note ?? '')}>
        <dt>{p.label}{p.note && <span> {p.note}</span>}</dt>
        <dd>{p.lei}{' '}lei</dd>
      </div>
    ))}
  </dl>
)

/** First screen of every inner page: the title and what to do on the left, one photograph on the right. */
export const Head = ({ title, lead, photo, children }: {
  title: string; lead: ReactNode; photo?: Photo; children?: ReactNode
}) => (
  <div className={photo ? 'head' : 'head head-plain'}>
    <div className="wrap head-row">
      <div className="head-text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      {photo && <Picture photo={photo} eager />}
    </div>
  </div>
)
