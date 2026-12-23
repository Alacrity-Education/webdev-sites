import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getFirm, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [{ items, cta }, { name, phones }] = await Promise.all([getNav(), getFirm()])
  const phone = phones[0]!.number
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={`${name}, prima pagină`} className="brand" href="/">
          <Logo name={name} />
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
