import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getFirm, getNav } from '@/data/site'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [{ items, cta }, { name }] = await Promise.all([getNav(), getFirm()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={`${name}, prima pagină`} className="brand" href="/">
          <Logo name={name} />
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
