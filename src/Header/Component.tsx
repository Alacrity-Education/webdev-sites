import Link from 'next/link'
import React from 'react'

import { getFirm, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [{ items, cta }, { logo, name, phone }] = await Promise.all([getNav(), getFirm()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={`${name}, prima pagină`} className="brand" href="/">
          <img alt={name} height={logo.height} src={logo.url} width={logo.width} />
        </Link>
        <SiteMenu
          cta={cta}
          extra={
            <a className="header-phone" href={tel(phone)}>
              {phone}
            </a>
          }
          items={items}
        />
      </div>
    </header>
  )
}
