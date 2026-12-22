import Link from 'next/link'
import React from 'react'

import { getMenu } from './getMenu'
import { Mark } from './Mark'
import { Menu } from './Menu'

export const SiteHeader = async () => (
  <header className="site-header">
    <div className="wrap site-header-row">
      <Link href="/" className="brand" aria-label="Complexul Muzeal Bistrița-Năsăud, pagina de început">
        <Mark />
        <span>
          Complexul Muzeal
          <br />
          Bistrița-Năsăud
        </span>
      </Link>
      <Menu items={await getMenu()} />
    </div>
  </header>
)
