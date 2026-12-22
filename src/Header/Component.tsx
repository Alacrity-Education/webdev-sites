import Link from 'next/link'
import React from 'react'

import { SiteMenu } from '@/components/SiteMenu'

import { citesteMeniul } from './meniu'

export async function Header() {
  const { items, cta } = await citesteMeniul()
  return (
    <header className="bara">
      <div className="container">
        <Link href="/" className="sigla" aria-label="Palatul Copiilor Deva, prima pagină">
          <img src="/logo-deva.svg" alt="" width={328} height={79} />
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
