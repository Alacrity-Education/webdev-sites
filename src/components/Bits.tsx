import type { ReactNode } from 'react'

import { EMAIL, MOBILE, OFFER_MAIL, type Phone } from '@content/company'
import type { Photo } from '@content/photos'
import { T, type Lang } from '@/lib/i18n'

const nb = (s: string) => s.replaceAll(' ', '\u00a0')
export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`

export const Tel = ({ phone }: { phone: Phone }) => <a className="tel" href={telHref(phone.n)}>{nb(phone.n)}</a>

/** "06-30-…" is how the number is dialled inside Hungary; the link works from anywhere. */
export const TelHu = ({ n }: { n: string }) => (
  <a className="tel" href={`tel:+36${n.replace(/^06/, '').replaceAll('-', '')}`}>{n.replaceAll('-', '\u2011')}</a>
)

export const Mail = ({ to = EMAIL }: { to?: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>

/** The one pair of actions used on every page. */
export const Actions = ({ lang }: { lang: Lang }) => (
  <p className="actions">
    <a className="btn" href={telHref(MOBILE.n)}>{T[lang].call}: {nb(MOBILE.n)}</a>
    <a className="btn btn-line" href={OFFER_MAIL[lang]}>{T[lang].write}</a>
  </p>
)

export const Picture = ({ photo, lang, eager, className }: { photo: Photo; lang: Lang; eager?: boolean; className?: string }) => (
  <figure className={`pic ${className ?? ''}`}>
    <img
      src={photo.url}
      width={photo.width}
      height={photo.height}
      alt={lang === 'ro' ? photo.alt_ro : photo.alt}
      style={{ objectPosition: photo.focus }}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
    {photo.credit && <figcaption>{T[lang].photo}: {photo.credit}</figcaption>}
  </figure>
)

export const PageHead = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="page-head wrap">
    <h1>{title}</h1>
    {children}
  </div>
)
