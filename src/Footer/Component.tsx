import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { T } from '@/i18n'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { address: string[]; home: string; notice: string }

const linksOf = (item: MenuItem): MenuLink[] => item.children!.flatMap((c) => ('children' in c ? c.children : [c]))

/** Contact, the groups of the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav] = [(await getGlobal<Record<Lang, FooterData>>('footer'))[lang], (await getGlobal<Record<Lang, Nav>>('header'))[lang]]
  const t = T[lang]
  const columns = [
    ...nav.items.filter((i) => i.children).map((i) => ({ label: i.label, links: linksOf(i) })),
    { label: t.pages, links: [{ label: f.home, href: lang === 'ro' ? '/' : '/en' }, ...(nav.items.filter((i) => i.href) as MenuLink[])] },
  ]
  return (
    <footer className="site-footer dark">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <Paragraphs text={f.address} />
          </address>
          {columns.map((c) => (
            <nav aria-label={`${c.label}, ${t.footer}`} key={c.label}>
              <h2>{c.label}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>aeroq.ro</a>
        </p>
      </div>
    </footer>
  )
}
