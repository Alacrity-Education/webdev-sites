import Link from 'next/link'
import React from 'react'

import { getCompany, getNav } from '@/data/site'
import { homeOf, shown, T, tel } from '@/site/strings'
import type { Lang } from '@/types'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

/** `other` is the address of this page in the other language. */
export async function Header({ lang, other }: { lang: Lang; other: string }) {
  const [{ items, cta }, company] = await Promise.all([getNav(lang), getCompany()])
  const phone = company.phones[0]!
  const t = T[lang]
  const switcher = (
    <a className="lang" href={other} hrefLang={lang === 'ro' ? 'en' : 'ro'} lang={lang === 'ro' ? 'en' : 'ro'}>
      {t.otherLang}
    </a>
  )
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={homeOf(lang)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={`Modarom, ${t.home.toLowerCase()}`} height={540} src="/logo.svg" width={520} />
        </Link>
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">{t.call} </span>
            {shown(phone, lang)}
          </span>
        </a>
        <SiteMenu cta={cta} extra={switcher} items={items} strings={t.menu} />
      </div>
    </header>
  )
}
