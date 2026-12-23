import Link from 'next/link'
import React from 'react'

import { getNav, getSite } from '@/data/site'
import { tel } from '@/utilities/phone'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, { contact, logo, name }] = await Promise.all([getNav(), getSite()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={`${name}, prima pagină`} height={logo.height} src={logo.src} width={logo.width} />
        </Link>
        <a className="btn header-phone" href={tel(contact.phone)}>
          <svg aria-hidden="true" height="18" viewBox="0 0 24 24" width="18">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.250 11.400 11.400 0 0 0 3.600.570 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.200 2.450.570 3.570a1 1 0 0 1-.250 1.020z"
              fill="currentColor"
            />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sunați </span>
            {contact.phone}
          </span>
        </a>
        <SiteMenu items={items} />
      </div>
    </header>
  )
}
