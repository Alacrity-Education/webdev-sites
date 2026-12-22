import React from 'react'
import { MENU, SUPPORT } from '../facts'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="head">
    <div className="wrap head-row">
      <a className="brand" href="/">
        <img alt="" height={547} src="/inima.svg" width={610} />
        <span>
          Fundația de Dezvoltare <br />
          Locală „Speranța”
        </span>
      </a>
      <SiteMenu cta={SUPPORT} items={MENU} />
    </div>
  </header>
)
