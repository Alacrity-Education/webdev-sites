import React from 'react'
import { getMenu, getPages, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { LanguageSwitch } from './LanguageSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const other: Lang = en ? 'ro' : 'en'
  const pairs = Object.fromEntries((await getPages()).map((p) => [pathOf(p, lang), pathOf(p, other)]))
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        {en ? 'Skip to content' : 'Sari la conținut'}
      </a>
      <div className="wrap bar">
        <a aria-label={en ? 'EVIDECOR, home page' : 'EVIDECOR, pagina principală'} className="logo" href={en ? '/en' : '/'}>
          <Logo />
        </a>
        <SiteMenu
          cta={en ? { label: 'Ask for an offer', href: '/en/contact' } : { label: 'Cere ofertă', href: '/contact' }}
          extra={<LanguageSwitch other={other} pairs={pairs} />}
          items={await getMenu(lang)}
          strings={en ? { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' } : undefined}
        />
      </div>
    </header>
  )
}

export const Logo = () => (
  <>
    <svg aria-hidden="true" height="30" viewBox="0 0 30 30" width="30">
      <path d="M0 4c8-3 12 3 18 1s8-3 12-1v7H0z" fill="#e3a51a" />
      <path d="M0 11c8-3 12 3 18 1s8-3 12-1v8H0z" fill="#c8372d" />
      <path d="M0 19c8-3 12 3 18 1s8-3 12-1v11H0z" fill="#2f7fb5" />
    </svg>
    <span>
      EVIDECOR<sup>®</sup>
    </span>
  </>
)
