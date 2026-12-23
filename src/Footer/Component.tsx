import Link from 'next/link'
import React from 'react'

import { Facts } from '@/components/Facts'
import { LangSwitch } from '@/components/LangSwitch'
import { getAddresses } from '@/data/site'
import type { Lang, Site } from '@/types'
import { COMPANY, OFFICIAL_URL } from '@/utilities/siteMetadata'

export const Footer: React.FC<{ lang: Lang; site: Site }> = async ({ lang, site }) => (
  <footer className="site-footer">
    <div className="wrap footer-grid">
      <div>
        <p className="footer-name">{COMPANY}</p>
        <p>{site.tagline}</p>
      </div>
      <div>
        <h2>{site.contactTitle}</h2>
        <Facts facts={site.contact} todo={site.todo} />
      </div>
      <nav aria-label={site.menu.open}>
        <h2>{site.menu.open}</h2>
        <ul className="footer-links">
          {site.items.map((i) => (
            <li key={i.href}>
              <Link href={i.href}>{i.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h2>{site.languages}</h2>
        <LangSwitch addresses={await getAddresses()} full label={site.languages} lang={lang} />
      </div>
    </div>
    <p className="wrap notice">
      {site.notice} <a href={OFFICIAL_URL}>giomario.ro</a>
    </p>
  </footer>
)
