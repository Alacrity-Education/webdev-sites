import Link from 'next/link'
import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getClinic, getGlobal, getServices, serviceHref } from '@/data/site'

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [f, { groups }, clinic] = await Promise.all([getGlobal<{ links: MenuLink[]; notice: string }>('footer'), getServices(), getClinic()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <p className="footer-name">{clinic.kind}</p>
            <address>
              {clinic.address.street}
              <br />
              {clinic.address.town}
            </address>
            <Phones />
            <p>
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {f.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Servicii oferite" className="footer-services">
            <h2>
              <Link href="/servicii">Servicii oferite</Link>
            </h2>
            {groups.map((g) => (
              <details key={g.slug} name="servicii">
                <summary>{g.name}</summary>
                <ul>
                  {g.services.map((s) => (
                    <li key={s.slug}>
                      <Link href={serviceHref(s)}>{s.title}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={clinic.official.url}>{clinic.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
