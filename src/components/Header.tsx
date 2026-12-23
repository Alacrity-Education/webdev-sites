import Link from 'next/link'
import React from 'react'

import { getCompany, getHeader } from '@/data/site'
import { tel, tight } from '@/site/strings'
import { SavedLink } from './SavedLink'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

export async function Header() {
  const [{ items, cta }, { phones }] = await Promise.all([getHeader(), getCompany()])
  const phone = phones[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Imobiliar Expert Grup, pagina de început" height={100} src="/logo.svg" width={412} />
        </Link>
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25a11.4 11.4 0 0 0 3.6 .57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25 .2 2.45 .57 3.57a1 1 0 0 1-.25 1.02z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sunați la </span>
            {tight(phone)}
          </span>
        </a>
        <SiteMenu cta={cta} extra={<SavedLink />} items={items} />
      </div>
    </header>
  )
}
