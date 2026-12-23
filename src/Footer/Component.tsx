import React from 'react'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Link } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { notice: string; documents: Link }

const External: React.FC<Link> = ({ label, href }) => (
  <a href={href}>
    {label}
    <span aria-hidden="true">{'\u00a0↗'}</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getContact()])
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <address>
          <img alt="" height={680} src="/lusor-alb.svg" width={4906} />
          <p>{c.name}</p>
          <p>
            <a href={c.phone.href}>{c.phone.label}</a>
          </p>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <p>Adresa: de completat</p>
          <p>
            <a href="/contact">Contact</a>
          </p>
        </address>
        {nav.items
          .filter((i) => i.children)
          .map((i) => (
            <nav aria-label={i.label} key={i.label}>
              <h2>{i.label}</h2>
              <ul>
                {(i.children as MenuLink[]).map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
                {i.label === 'Pentru scris' &&
                  nav.items
                    .filter((x) => !x.children && x.href !== '/contact')
                    .map((x) => (
                      <li key={x.label}>
                        <a href={x.href}>{x.label}</a>
                      </li>
                    ))}
              </ul>
            </nav>
          ))}
      </div>
      <div className="wrap footer-notice">
        <p>
          {f.notice} <External href={OFFICIAL_URL} label="lusor.ro" />
        </p>
        <p>
          <External {...f.documents} />
        </p>
      </div>
    </footer>
  )
}
