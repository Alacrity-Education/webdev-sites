import type { ReactNode } from 'react'

import { phones, type PhoneKey } from '@content/contact'
import { href, pick, type Lang, type PageKey } from '@/site/routes'
import { NAMES } from '@/site/names'

export const Tel = ({ to, className }: { to: PhoneKey; className?: string }) => (
  <a className={`tel ${className ?? ''}`} href={`tel:${phones[to].tel}`}>{phones[to].label}</a>
)
export const Mail = ({ to }: { to: string }) => <a className="mail" href={`mailto:${to}`}>{to.split('@')[0]}<wbr />@{to.split('@')[1]}</a>

/** A link to another website: says so to screen readers too. */
export const Out = ({ to, lang, children }: { to: string; lang: Lang; children: ReactNode }) => (
  <a href={to} rel="noopener">
    {children}<span aria-hidden="true"> ↗</span><span className="sr"> ({pick(lang)('pe alt site', 'másik honlapon')})</span>
  </a>
)

/** Something the company still has to supply. */
export const Gap = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <p className="gap"><strong>{pick(lang)('De completat:', 'Kiegészítendő:')}</strong> {children}</p>
)

export const Head = ({ lang, trail = [], title, children }: { lang: Lang; trail?: PageKey[]; title: string; children?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      {trail.length > 0 && (
        <nav className="trail" aria-label={pick(lang)('Unde sunteți', 'Hol jár')}>
          <ol>{trail.map((k) => <li key={k}><a href={href(k, lang)}>{k === 'service' ? pick(lang)('Service', 'Szerviz') : NAMES[k][lang]}</a></li>)}</ol>
        </nav>
      )}
      <h1>{title}</h1>
      {children}
    </div>
  </div>
)
