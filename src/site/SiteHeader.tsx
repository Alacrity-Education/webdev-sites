import Link from 'next/link'
import React from 'react'

import header from '../../content/globals/header.json'
import { Mark } from './Bits'
import { SiteMenu } from './SiteMenu'

export const SiteHeader = () => (
  <header className="site-header">
    <div className="wrap">
      <Link href="/" className="brand">
        <Mark />
        <span>
          Muzeele
          <br />
          din Fălticeni
        </span>
      </Link>
      <SiteMenu items={header.menu} cta={header.cta} />
    </div>
  </header>
)
