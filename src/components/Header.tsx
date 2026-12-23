import Link from 'next/link'
import React from 'react'

import { getCompany, getHeader, getPageByKey } from '@/data/site'
import { addressOf, T, tel, tight, type Lang } from '@/site/strings'
import { Cube } from './Logo'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

/** `page` is the key of the current page: the language switch leads to the same page. */
export async function Header({ lang, page = 'home' }: { lang: Lang; page?: string }) {
  const other: Lang = lang === 'ro' ? 'en' : 'ro'
  const [{ items, cta }, company, twin] = await Promise.all([getHeader(lang), getCompany(lang), getPageByKey(other, page)])
  const t = T[lang]
  const number = company.phones[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={addressOf(lang, 'home')}>
          <Cube />
          <span>
            Bucharest East <span className="brand-second">Logistic Center</span>
            <span className="sr">, {t.home}</span>
          </span>
        </Link>
        <a className="header-phone" href={tel(number)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">{t.call} </span>
            {tight(number)}
          </span>
        </a>
        <SiteMenu
          cta={cta}
          extra={
            <a aria-label={t.other} className="lang" href={addressOf(other, twin?.slug ?? 'home')} hrefLang={other} lang={other}>
              <span className="lang-short">{t.otherShort}</span>
              <span className="lang-long">{t.other}</span>
            </a>
          }
          items={items}
          strings={t.menu}
        />
      </div>
    </header>
  )
}
