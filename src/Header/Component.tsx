import Link from 'next/link'
import React from 'react'

import { LangSwitch } from '@/components/LangSwitch'
import { Logo } from '@/components/Logo'
import { getAddresses } from '@/data/site'
import type { Lang, Site } from '@/types'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export const Header: React.FC<{ lang: Lang; site: Site }> = async ({ lang, site }) => (
  <header className="site-header">
    <div className="wrap bar">
      <Link aria-label={site.home} className="logo-link" href={site.items[0]!.href}>
        <Logo tagline={site.tagline} />
      </Link>
      <SiteMenu
        cta={site.cta}
        extra={<LangSwitch addresses={await getAddresses()} label={site.languages} lang={lang} />}
        items={site.items}
        strings={site.menu}
      />
    </div>
  </header>
)
