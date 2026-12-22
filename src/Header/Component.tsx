import Link from 'next/link'
import React from 'react'

import { SiteMenu } from '@/components/SiteMenu/SiteMenu'
import { Coroana } from '@/site/Coroana'

import { citesteMeniul } from './meniu'

export async function Header() {
  return (
    <header className="cap">
      <div className="container">
        <Link href="/" className="sigla" aria-label="Palatul Copiilor Oradea, prima pagină">
          <Coroana />
          <span>
            Palatul Copiilor
            <br />
            Oradea
          </span>
        </Link>
        <SiteMenu {...await citesteMeniul()} />
      </div>
    </header>
  )
}
