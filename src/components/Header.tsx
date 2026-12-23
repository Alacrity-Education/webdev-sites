import React from 'react'

import { getCompany, getNav } from '@/data/site'
import { tel } from '@/site/config'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

export async function Header() {
  const [{ items, cta }, company] = await Promise.all([getNav(), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Caucci, pagina de început" height={70} src="/logo.svg" width={376} />
        </a>
        <a className="header-phone" href={tel(company.phone)}>
          <svg aria-hidden="true" height="18" viewBox="0 0 24 24" width="18">
            <path
              d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z"
              fill="currentColor"
            />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sunați la </span>
            {company.phone}
          </span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
