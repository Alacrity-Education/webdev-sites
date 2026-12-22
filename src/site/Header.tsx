import React from 'react'
import { CTA, NAV } from './nav'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="top">
    <div className="wrap">
      <a className="logo" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-vasilache.webp" width={420} height={344} alt="" />
        <span>
          Teatrul Vasilache <small>Botoșani, din 1953</small>
        </span>
      </a>
      <SiteMenu items={NAV} cta={CTA} />
    </div>
  </header>
)
