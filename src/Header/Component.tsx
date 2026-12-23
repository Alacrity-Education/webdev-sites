import React from 'react'
import { getMenu, getSite, pairs } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang } from '@/types'
import { LANGUAGES, tel } from '@/utilities/site'
import { LanguageSwitch } from './LanguageSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const [site, menu, t] = [await getSite(lang), await getMenu(lang), UI[lang]]
  const { number } = site.phones[0]!
  const others = Object.fromEntries(
    await Promise.all(LANGUAGES.filter((l) => l !== lang).map(async (l) => [l, await pairs(lang, l)] as const)),
  )
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        {t.skip}
      </a>
      <div className="wrap bar">
        <a aria-label={`${site.name}, ${t.homePage}`} className="logo" href={site.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={site.logo.height} src={site.logo.src} width={site.logo.width} />
        </a>
        <a className="header-phone" href={tel(number)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
          <span className="sr">{t.call} </span>
          <span className="header-phone-number">{number}</span>
        </a>
        <SiteMenu
          cta={menu.cta}
          extra={<LanguageSwitch label={t.languages} lang={lang} pairs={others} />}
          items={menu.items}
          strings={t.menu}
        />
      </div>
    </header>
  )
}
