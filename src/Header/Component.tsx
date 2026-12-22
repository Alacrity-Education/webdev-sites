import Link from 'next/link'
import React from 'react'

import { PhoneIcon } from '@/components/Phone'
import { getClinic, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, { contact, name }] = await Promise.all([getNav(), getClinic()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={`${name}, prima pagină`} height={90} src="/logo.svg" width={215} />
        </Link>
        <a className="header-phone" href={tel(contact.phone)}>
          <PhoneIcon />
          <span className="header-phone-text">
            <span className="sr">Sunați la </span>
            {contact.phone}
          </span>
        </a>
        <SiteMenu items={items} />
      </div>
    </header>
  )
}
