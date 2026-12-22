import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { LanguageSwitch } from '@/components/site/client'
import { findPages, getMenu, type Lang, pathOf } from '@/components/site/content'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const pairs = Object.fromEntries((await findPages()).map((p) => [pathOf(p.slug), p.other]))
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        {en ? 'Skip to content' : 'Sari la conținut'}
      </a>
      <div className="wrap site-header__bar">
        <Link
          href={en ? '/en' : '/'}
          className="site-header__logo"
          aria-label={en ? 'APDP, home page' : 'APDP, pagina principală'}
        >
          <Logo lang={lang} />
        </Link>
        <SiteMenu
          items={await getMenu(lang)}
          extra={<LanguageSwitch pairs={pairs} />}
          strings={
            en ? { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' } : undefined
          }
        />
      </div>
    </header>
  )
}
