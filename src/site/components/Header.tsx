import React from 'react'
import { MENU } from '../facts'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="head">
    <div className="wrap head-row">
      <a className="brand" href="/">
        <img alt="" height={196} src="/sigla.png" width={129} />
        <span>
          Centrul Cultural
          <br />
          „Drăgan Muntean” Deva
        </span>
      </a>
      <SiteMenu items={MENU} />
    </div>
  </header>
)
