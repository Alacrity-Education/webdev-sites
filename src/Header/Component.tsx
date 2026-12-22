import Link from 'next/link'
import React from 'react'

import { Mark } from '@/components/Mark'
import { getMenu } from './getMenu'
import { SiteMenu } from './SiteMenu'

export async function Header() {
  const { items, cta } = await getMenu()
  return (
    <header className="site-header">
      <a href="#continut" className="skip">
        Sari la conținut
      </a>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Școala Postliceală Hipocrate Constanța, acasă">
          <Mark />
          <span>
            {'Școala\u00a0Postliceală'} <strong>Hipocrate Constanța</strong>
          </span>
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
