import Link from 'next/link'
import React from 'react'

import { getMenu } from './getMenu'
import { SiteMenu } from './SiteMenu'

export async function Header() {
  return (
    <header className="site-header">
      <a href="#continut" className="skip">
        Sari la conținut
      </a>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Liceul de Arte „Hariclea Darclée” Brăila, prima pagină">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt="" width={133} height={140} />
          <span>
            Liceul de Arte <strong>„Hariclea Darclée”</strong> Brăila
          </span>
        </Link>
        <SiteMenu items={await getMenu()} />
      </div>
    </header>
  )
}
