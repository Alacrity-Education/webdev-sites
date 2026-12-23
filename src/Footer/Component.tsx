import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { official: { label: string; links: Action[] }; notice: string }

const Links: React.FC<{ title: string; links: Action[]; wide?: boolean }> = ({ title, links, wide }) => (
  <nav aria-label={title} className={wide ? 'footer-wide' : undefined}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href + l.label}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)
const flat = (i: MenuItem): MenuLink[] => (i.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

/** Contact, the same groups as the menu, legal links and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo light />
            <p>SC TERA IMPEX SRL</p>
            {c.offices[0]!.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            {c.phones.map((p) => (
              <p key={p.href}>
                <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Links key={g.label} links={flat(g)} title={g.label} wide={flat(g).length > 12} />
            ))}
          <Links links={[...single, nav.cta]} title="Pagini" />
          <Links links={f.official.links} title={f.official.label} />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
