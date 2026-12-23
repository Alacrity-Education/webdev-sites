import Link from 'next/link'
import React from 'react'

import { getCompany, getNav } from '@/data/site'
import { homeOf, LANG_NAME, LANGS, T, tel } from '@/site/strings'
import type { Lang } from '@/types'
import { joined } from './Md'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

/** `addresses`: this page in each language. */
export async function Header({ lang, addresses }: { lang: Lang; addresses: Record<Lang, string> }) {
  const [{ items }, { phone }] = await Promise.all([getNav(lang), getCompany()])
  const t = T[lang]
  const languages = (
    <span aria-label={t.language} className="langs" role="group">
      {LANGS.map((l) => (
        <a aria-current={l === lang ? 'true' : undefined} aria-label={LANG_NAME[l]} href={addresses[l]} hrefLang={l} key={l} lang={l}>
          {l.toUpperCase()}
        </a>
      ))}
    </span>
  )
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={homeOf(lang)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={`Prima, Regele Măslinei: ${t.home}`} height={185} src="/images/sigla-prima.webp" width={421} />
        </Link>
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"
              fill="currentColor"
            />
          </svg>
          <span className="header-phone-text">
            <span className="sr">{t.call} </span>
            {joined(phone)}
          </span>
        </a>
        <SiteMenu extra={languages} items={items} strings={t.menu} />
      </div>
    </header>
  )
}
