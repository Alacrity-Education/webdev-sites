import Link from 'next/link'
import React from 'react'

import { Mark } from '@/components/Mark'
import { getMenu } from './getMenu'
import { Menu } from './Menu'

export async function Header() {
  return (
    <header className="site-header">
      <a href="#continut" className="skip">
        Sari la conținut
      </a>
      <div className="wrap">
        <Link
          href="/"
          className="brand"
          aria-label="Școala Populară de Arte Titel Popovici Iași, acasă"
        >
          <Mark />
          <span>
            Școala Populară de Arte <strong>Titel Popovici Iași</strong>
          </span>
        </Link>
        <Menu items={await getMenu()} />
      </div>
    </header>
  )
}
