import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getClinic, getGlobal } from '@/data/site'
import { tel } from '@/utilities/phone'

export async function Footer() {
  const [f, clinic] = await Promise.all([getGlobal<{ links: MenuLink[]; notice: string }>('footer'), getClinic()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-name">{clinic.kind}</p>
            <address>
              {clinic.address.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          </div>
          <div>
            <h2>Telefon</h2>
            <a className="footer-phone" href={tel(clinic.phone)}>
              {clinic.phone}
            </a>
          </div>
          <nav aria-label="Pagini">
            <ul>
              {f.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={clinic.official.url}>{clinic.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
