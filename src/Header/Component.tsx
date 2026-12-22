import Link from 'next/link'
import React from 'react'

import { SiteMenu } from '@/components/SiteMenu'

import { citesteMeniul } from './meniu'

export async function Header() {
  const { items, cta } = await citesteMeniul()
  return (
    <header className="bara">
      <div className="container">
        <Link href="/" className="sigla" aria-label="ADI Eco-Metropolitan Cluj, prima pagină">
          <img src="/logo.svg" alt="" width={1510} height={200} />
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
