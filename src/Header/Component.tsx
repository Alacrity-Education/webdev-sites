import Link from 'next/link'
import React from 'react'

import { Brand } from '@/components/Brand'
import { getLab, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta?: MenuLink }

const ENGLISH = { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' }

/** Without `nav`, the Romanian menu from content/globals/header.json. */
export async function Header({ lang = 'ro', nav }: { lang?: 'ro' | 'en'; nav?: Nav }) {
  const [{ items, cta }, { contact }] = await Promise.all([nav ?? getNav(), getLab()])
  const ro = lang === 'ro'
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={ro ? '/' : '/en'}>
          <Brand />
        </Link>
        <a className="header-phone" href={tel(contact.phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"
              fill="currentColor"
            />
          </svg>
          <span className="header-phone-text">
            <span className="sr">{ro ? 'Sunați ' : 'Call '}</span>
            {contact.phone}
          </span>
        </a>
        <SiteMenu
          cta={cta}
          extra={
            <a className="language" href={ro ? '/en' : '/'} hrefLang={ro ? 'en' : 'ro'} lang={ro ? 'en' : 'ro'}>
              {ro ? 'English' : 'Română'}
            </a>
          }
          items={items}
          strings={ro ? undefined : ENGLISH}
        />
      </div>
    </header>
  )
}
