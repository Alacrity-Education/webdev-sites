import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Address } from '@/blocks/Visit'
import { getGlobal, getLab, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'

type FooterData = { legal?: MenuLink[]; notice: string }

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, lab] = await Promise.all([getGlobal<FooterData>('footer'), getNav(), getLab()])
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const columns = [
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: 'Alte pagini', links: [...single, ...(nav.cta ? [nav.cta] : []), ...(f.legal ?? [])] },
  ]
  const several = lab.points.length > 1
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-lab">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={lab.logo.height} loading="lazy" src={lab.logo.light} width={lab.logo.width} />
            <p>
              {lab.legalName}
              {!several && <Address point={lab.points[0]!} />}
            </p>
            {several && (
              <ul>
                {lab.points.map((p, i) => (
                  <li key={p.id}>
                    <strong>{p.name}</strong>
                    <Address point={p} />
                    {/* The centre's own numbers belong to the first address. */}
                    {(i ? [p.phone] : [p.phone ?? lab.contact.phone, lab.contact.phone2]).map(
                      (n) =>
                        n && (
                          <a className="phone" href={tel(n)} key={n}>
                            {n}
                          </a>
                        ),
                    )}
                  </li>
                ))}
              </ul>
            )}
            <p>
              {!several && (
                <a className="phone" href={tel(lab.contact.phone)}>
                  {lab.contact.phone}
                </a>
              )}
              {!several && lab.contact.phone2 && (
                <a className="phone" href={tel(lab.contact.phone2)}>
                  {lab.contact.phone2}
                </a>
              )}
              {lab.contact.email && (
                <a className="phone" href={`mailto:${lab.contact.email}`}>
                  {lab.contact.email}
                </a>
              )}
            </p>
          </div>
          <div className="footer-groups">
            {columns.map((c) => (
              <nav aria-label={c.title} key={c.title}>
                <h2>{c.title}</h2>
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
        </div>
        <p className="footer-notice">
          {f.notice} <a href={lab.official.url}>{lab.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
