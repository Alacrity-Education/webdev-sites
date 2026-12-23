import React from 'react'
import { Logo } from '@/components/Logo'
import { getContact, getPages, pathOf, shown } from '@/data/site'
import type { Page } from '@/types'
import { SITE_NAME } from '@/utilities/siteMetadata'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ page }: { page: Page }) {
  const [c, pages] = await Promise.all([getContact(), getPages()])
  const home = pathOf(page)
  const { ui } = page
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={home}>
          <Logo alt={`${SITE_NAME}, ${ui.home}`} />
        </a>
        <SiteMenu
          cta={{ label: `${page.call}: ${shown(c.mobile, page)}`, href: c.mobile.href! }}
          items={[
            ...page.nav.map((n) => ({ label: n.label, href: `${home}#${n.id}` })),
            { label: page.title, hint: ui.language, children: pages.map((p) => ({ label: p.title, href: pathOf(p), lang: p.lang })) },
          ]}
          strings={ui}
        />
      </div>
    </header>
  )
}
