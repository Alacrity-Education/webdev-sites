import Link from 'next/link'
import React from 'react'

import { Tree } from '@/components/Tree'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: Action[]; cta: Action }

export async function Header() {
  const { items, cta } = await getGlobal<Nav>('header')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Tree />
          <span>
            Fundația <span className="brand-name">Ana Aslan</span>
          </span>
        </Link>
        <SiteMenu cta={{ ...cta, external: true }} items={items} />
      </div>
    </header>
  )
}
