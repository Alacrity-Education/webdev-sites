import React from 'react'
import { CTA, MENU } from '../facts'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="head">
    <div className="wrap head-row">
      <a className="brand" href="/">
        <img alt="" height={312} src="/sigle.svg" width={1064} />
        <span>
          Centrul Cultural Municipal
          <br />
          Râmnicu Vâlcea
        </span>
      </a>
      <SiteMenu cta={CTA} items={MENU} />
    </div>
  </header>
)
