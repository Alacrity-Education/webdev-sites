import React from 'react'
import { CTA, MENU } from '../facts'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="head">
    <div className="wrap head-row">
      <a className="brand" href="/">
        <img alt="" height={192} src="/sigla.png" width={192} />
        <span>
          Centrul Cultural
          <br />
          Sighetu Marmației
        </span>
      </a>
      <SiteMenu cta={CTA} items={MENU} />
    </div>
  </header>
)
