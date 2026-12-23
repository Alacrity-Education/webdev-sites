import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; company: string; groups: { title: string; links: MenuLink[] }[]; notice: string }

/** Contact, every page of the menu, the company's registration and the notice that the site is unofficial. */
export async function Footer() {
  const f = await getGlobal<FooterData>('footer')
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <address>
              <Paragraphs text={f.address} />
            </address>
          </div>
          {f.groups.map((g) => (
            <nav aria-label={g.title} key={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-notice">
          <p>
            {f.name} · {f.company}
          </p>
          <p>
            {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/\/$/, '')}</A>
          </p>
        </div>
      </div>
    </footer>
  )
}
