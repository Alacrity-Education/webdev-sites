import React from 'react'
import { CTA, NAV } from './nav'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="top">
    <div className="wrap">
      <a className="logo" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.svg" width={124} height={145} alt="" />
        <span>
          Teatrul <br />
          Alexandru Davila <small>Pitești</small>
        </span>
      </a>
      <SiteMenu items={NAV} cta={CTA} />
    </div>
  </header>
)
