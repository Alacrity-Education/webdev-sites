import Link from 'next/link'
import React from 'react'

import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

import { citesteMeniul } from './meniu'

export async function Header() {
  return (
    <header className="cap">
      <div className="container">
        <Link href="/" className="sigla" aria-label="Palatul Copiilor Satu Mare, prima pagină">
          <img src="/sigla.webp" alt="" width="420" height="293" />
          <span>
            Palatul Copiilor
            <br />
            Satu Mare
          </span>
        </Link>
        <SiteMenu {...await citesteMeniul()} cta={{ label: 'Înscriere', href: '/inscriere' }} />
      </div>
    </header>
  )
}
