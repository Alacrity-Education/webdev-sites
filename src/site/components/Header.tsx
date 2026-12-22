import React from 'react'
import { MENU, RADIO } from '../facts'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="head">
    <div className="wrap head-row">
      <a className="brand" href="/">
        <img alt="" height={265} src="/emblema.webp" width={260} />
        <span>
          <small>Centrul de Cultură și Artă</small>
          Tradiții Clujene
        </span>
      </a>
      <SiteMenu cta={RADIO} items={MENU} />
    </div>
  </header>
)
