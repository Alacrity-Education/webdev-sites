import React from 'react'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Lang, Nav } from '@/types'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

/** The Romanian site has its own pages; English and French have one page each. */
const LANGUAGES: { lang: Lang; name: string; href: string }[] = [
  { lang: 'ro', name: 'Română', href: '/' },
  { lang: 'en', name: 'English', href: '/en' },
  { lang: 'fr', name: 'Français', href: '/fr' },
]

export async function Header({ lang }: { lang: Lang }) {
  const nav = (await getGlobal<Record<Lang, Nav>>('header'))[lang]
  const languages = (
    <span aria-label={nav.language} className="languages" role="group">
      {LANGUAGES.map((l) => (
        <a aria-current={l.lang === lang ? 'true' : undefined} href={l.href} hrefLang={l.lang} key={l.lang} lang={l.lang}>
          <span aria-hidden="true">{l.lang.toUpperCase()}</span>
          <span className="sr">{l.name}</span>
        </a>
      ))}
    </span>
  )
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a aria-label={nav.home} className="brand" href={lang === 'ro' ? '/' : `/${lang}`}>
          <Logo />
        </a>
        {/* Narrow screens only: on wide ones the menu's own button shows the number. */}
        <a aria-label={nav.cta.label} className="call" href={nav.cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={nav.cta} extra={languages} items={nav.items} strings={nav.strings} />
      </div>
    </header>
  )
}
