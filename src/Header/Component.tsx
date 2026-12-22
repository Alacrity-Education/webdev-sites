import Link from 'next/link'
import React from 'react'
import { Mark } from '@/components/Mark'
import { getNav } from '@/data/site'
import type { Lang } from '@/types'
import { SITE_NAME } from '@/utilities/siteMetadata'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

const EN = { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'other website' }

export async function Header({ lang }: { lang: Lang }) {
  const { items, cta, other } = await getNav(lang)
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'en' ? '/en' : '/'}>
          <Mark />
          {SITE_NAME}
        </Link>
        <SiteMenu
          cta={cta}
          extra={
            <a className="lang" href={other.href} hrefLang={lang === 'en' ? 'ro' : 'en'} lang={lang === 'en' ? 'ro' : 'en'}>
              {other.label}
            </a>
          }
          items={items}
          strings={lang === 'en' ? EN : undefined}
        />
      </div>
    </header>
  )
}
