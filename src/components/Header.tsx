import Link from 'next/link'
import React from 'react'
import { getCompany, getSite, pathOf } from '@/data/site'
import { SITE_NAME, tel, tight } from '@/site/strings'
import type { Lang, PageKey } from '@/types'
import { Icon } from './Icon'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

export async function Header({ lang, page = 'home' }: { lang: Lang; page?: PageKey }) {
  const otherLang = lang === 'ro' ? 'en' : 'ro'
  const [site, c, other] = await Promise.all([getSite(lang), getCompany(), pathOf(otherLang, page)])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={site.ui.homeAria} className="brand" href={lang === 'ro' ? '/' : '/en'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={92} src="/logo.svg" width={148} />
          <span>{SITE_NAME}</span>
        </Link>
        <a className="header-phone" href={tel(c.phone)}>
          <Icon name="phone" />
          <span className="header-phone-text">
            <span className="sr">{site.ui.call} </span>
            {tight(c.phone)}
          </span>
        </a>
        <SiteMenu
          cta={site.cta}
          extra={
            // A plain link: each language has its own root layout.
            <a aria-label={site.other.aria} className="lang" href={other} hrefLang={otherLang} lang={otherLang}>
              <span className="lang-short">{site.other.short}</span>
              <span className="lang-long">{site.other.label}</span>
            </a>
          }
          items={site.menu}
          strings={site.menuStrings}
        />
      </div>
    </header>
  )
}
