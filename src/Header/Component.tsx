import Link from 'next/link'
import React from 'react'

import { PhoneIcon } from '@/components/Call'
import { getFirm, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [{ items }, { contact, name, kind }] = await Promise.all([getNav(), getFirm()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height="51" src="/arce.svg" width="34" />
          <span>
            <strong>{name}</strong>
            <span>{kind}</span>
          </span>
        </Link>
        <SiteMenu items={items} />
        <a className="header-phone" href={tel(contact.dispatch)}>
          <PhoneIcon />
          <span className="sr">Sunați la dispecerat, </span>
          {contact.dispatch}
        </a>
      </div>
    </header>
  )
}
