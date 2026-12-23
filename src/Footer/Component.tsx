import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; phones: string[]; pages: string; contact: string; notice: string }

/** Address, phones, the pages of the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const f = (await getGlobal<Record<Lang, FooterData>>('footer'))[lang]
  const nav = (await getGlobal<Record<Lang, Nav>>('header'))[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <div>
            <h2>{f.contact}</h2>
            <Paragraphs text={f.phones} />
          </div>
          <nav aria-label={f.pages}>
            <h2>{f.pages}</h2>
            <ul>
              {([...nav.items, nav.cta] as MenuLink[]).map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            colcear.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
