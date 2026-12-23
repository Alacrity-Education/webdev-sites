import Link from 'next/link'
import React from 'react'

import { Brand } from '@/components/Brand'
import { getClinic, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, { contact }] = await Promise.all([getNav(), getClinic()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Brand />
          <span className="sr">, prima pagină</span>
        </Link>
        <a className="header-phone" href={tel(contact.phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z"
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
