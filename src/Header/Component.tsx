import Link from 'next/link'
import React from 'react'

import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

import { citesteMeniul } from './meniu'

export async function Header() {
  return (
    <header className="cap">
      <div className="container">
        <Link href="/" className="sigla" aria-label="Clubul Copiilor Lugoj, prima pagină">
          <img src="/sigla.svg" alt="" width="68" height="68" />
          <span>
            Clubul Copiilor
            <br />
            Lugoj
          </span>
        </Link>
        <SiteMenu {...await citesteMeniul()} />
      </div>
    </header>
  )
}
