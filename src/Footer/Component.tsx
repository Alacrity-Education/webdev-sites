import React from 'react'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getFirm, getGlobal, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'

/** The firm's details, then the same groups as the menu. */
export async function Footer() {
  const [{ notice }, nav, firm] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getFirm()])
  const flat = (item: MenuItem) => (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const columns = [
    { title: firm.name, links: [...single, ...(nav.cta ? [nav.cta] : []), { label: 'Facebook', href: firm.contact.facebook }] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: flat(i) })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-firm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={1280} loading="lazy" src="/sonorom-alb.svg" width={3824} />
            <p>{firm.legalName}</p>
            <address>
              {firm.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </address>
            <p>{firm.hours}. Sunați înainte de vizită.</p>
            <p>
              <a className="nowrap" href={tel(firm.contact.phone)}>
                {firm.contact.phone}
              </a>
              <br />
              <a className="nowrap" href={tel(firm.contact.mobile)}>
                {firm.contact.mobile}
              </a>
              <br />
              <a href={`mailto:${firm.contact.email}`}>{firm.contact.email}</a>
            </p>
          </div>
          {columns.map((c, i) => (
            <nav aria-label={i ? c.title : 'Pagini'} key={c.title}>
              <h2>{i ? c.title : 'Pagini'}</h2>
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
          {notice} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
