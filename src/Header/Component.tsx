import Link from 'next/link'
import React from 'react'

import { SiteMenu } from '@/components/SiteMenu'

import { citesteMeniul } from './meniu'

export async function Header() {
  const { items, cta } = await citesteMeniul()
  return (
    <header className="bara">
      <div className="container">
        <Link href="/" className="sigla">
          <img src="/images/emblema-160.webp" alt="" width={160} height={132} />
          <span>Palatul Copiilor <span>Craiova</span></span>
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
