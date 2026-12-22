import Link from 'next/link'
import React from 'react'

import { SiteMenu } from '@/components/SiteMenu'

import { citesteMeniul } from './meniu'

export async function Header() {
  const { items, cta } = await citesteMeniul()
  return (
    <header className="bara">
      <div className="container">
        <Link href="/" className="sigla" aria-label="ADIS Iași, prima pagină">
          <img src="/logo.svg" alt="" width={1880} height={1580} />
          <span className="nume-lung">Asociația de Dezvoltare Intercomunitară pentru Salubritate Iași</span>
          <span className="nume-scurt">Salubritate în județul Iași</span>
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
