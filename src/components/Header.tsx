'use client'
import { usePathname } from 'next/navigation'

import { PHONE, PHONE_TOURS } from '@content/company'
import { menu } from '@/site/menu'

import { tel } from './Bits'
import { SiteMenu } from './SiteMenu'

/** The phone button follows the page: excursions have their own number. */
export function Header() {
  const phone = /^\/(excursii|galeriefoto)/.test(usePathname() ?? '') ? PHONE_TOURS : PHONE
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="/">
          <img src="/brand/logo.svg" width={3260} height={840} alt="Viltrans, prima pagină" />
        </a>
        <a className="call" href={tel(phone)} aria-label={`Sună la ${phone}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
        </a>
        <SiteMenu items={menu} cta={{ label: phone.replaceAll(' ', ' '), href: tel(phone) }} />
      </div>
    </header>
  )
}
