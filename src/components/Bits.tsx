import type { ReactNode } from 'react'

import { PHOTOS, type PhotoId } from '@content/photos'
import { path, type PageId } from '@content/routes'
import { ADDRESSES, EMAIL, type Lang, PHONES, type Place } from '@content/site'

export const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
const solid = (n: string) => n.replaceAll(' ', '\u00a0')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={tel(n)}>{solid(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

export const Handset = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
)
/** The numbers people come for, large enough to tap without looking twice. */
export const CallButtons = ({ numbers, lang }: { numbers: readonly string[]; lang: Lang }) => (
  <p className="buttons">
    {numbers.map((n, i) => (
      <a key={n} className={i ? 'btn btn-line' : 'btn'} href={tel(n)} aria-label={`${lang === 'ro' ? 'Sunați la' : 'Call'} ${n}`}>
        <Handset />{solid(n)}
      </a>
    ))}
  </p>
)

export function Pic({ id, lang, eager, contain, alt }: { id: PhotoId; lang: Lang; eager?: boolean; contain?: boolean; alt?: string }) {
  const p = PHOTOS[id]
  return (
    <img
      src={p.url} width={p.width} height={p.height} alt={alt ?? p.alt[lang]}
      className={contain ? 'contain' : undefined}
      style={p.focus ? { objectPosition: p.focus } : undefined}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}
    />
  )
}

const T = {
  ro: {
    dated: (d: string) => <><strong>Confirmați la telefon înainte de a merge la ghișeu.</strong> Lista este de pe site-ul firmei, pagină modificată ultima dată la {d}. Actele și instituțiile se pot schimba.</>,
    gap: 'De completat de firmă.', map: 'Căutați adresa pe hartă',
  },
  en: {
    dated: (d: string) => <><strong>Please confirm by phone before you go to any office.</strong> The list comes from the company’s website, a page last changed on {d}. Documents and institutions may change.</>,
    gap: 'To be completed by the company.', map: 'Look up the address on a map',
  },
}

/** The same small parts for both languages. */
export const bits = (lang: Lang) => ({
  L: ({ to, hash = '', children }: { to: PageId; hash?: string; children: ReactNode }) => <a href={path(to, lang) + hash}>{children}</a>,
  Dated: ({ on }: { on: string }) => <p className="note">{T[lang].dated(on)} <Tel n={PHONES.funeral[0]} /></p>,
  Gap: ({ children }: { children: ReactNode }) => <p className="gap"><strong>{T[lang].gap}</strong> {children}</p>,
  Photos: ({ ids, small, contain }: { ids: PhotoId[]; small?: boolean; contain?: boolean }) => (
    <ul className={small ? 'shots shots-small' : 'shots'}>{ids.map((id) => <li key={id}><Pic id={id} lang={lang} contain={contain} /></li>)}</ul>
  ),
  /** Text beside one photo. */
  Beside: ({ photo, children }: { photo: PhotoId; children: ReactNode }) => (
    <div className="beside"><div className="prose">{children}</div><Pic id={photo} lang={lang} eager /></div>
  ),
  Address: ({ at }: { at: Place }) => (
    <address>{ADDRESSES[at].street}<br />{ADDRESSES[at].post}<br /><a href={ADDRESSES[at].map}>{T[lang].map}</a></address>
  ),
  Card: ({ to, photo, title, contain, children }: { to: PageId; photo: PhotoId; title: string; contain?: boolean; children: ReactNode }) => (
    <li className="card">
      <Pic id={photo} lang={lang} contain={contain} alt="" />
      <div><h3><a href={path(to, lang)}>{title}</a></h3>{children}</div>
    </li>
  ),
  Row: ({ to, title, children }: { to: PageId; title: string; children: ReactNode }) => (
    <li><h3><a href={path(to, lang)}>{title}</a></h3><p>{children}</p></li>
  ),
})
export type PageDef = {
  title: string
  /** Shorter name for menus. */
  nav: string
  desc: string
  lead?: ReactNode
  body: ReactNode
  /** The official page the facts come from and the day it was last changed. */
  src: string
  mod: string
  monuments?: boolean
}
