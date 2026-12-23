import Link from 'next/link'
import React from 'react'

import { getClinic, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [{ items }, { name, phones }] = await Promise.all([getNav(), getClinic()])
  const phone = phones[0]!.number
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {name} <span>Cabinet stomatologic</span>
        </Link>
        <SiteMenu items={items} />
        {/* Outside the menu, so that it stays in the bar on a phone. */}
        <a aria-label={`Sunați la ${phone}`} className="call" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.6 2.5 9.8 3l1.4 4.6-2.3 2a13 13 0 0 0 5.5 5.5l2-2.3 4.6 1.4.5 3.2c0 2-1.500 3.600-3.500 3.600C9.500 21 3 14.500 3 6c0-2 1.600-3.500 3.600-3.500Z" fill="currentColor" />
          </svg>
          <span>{phone}</span>
        </a>
      </div>
    </header>
  )
}
