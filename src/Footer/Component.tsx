import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getGlobal, getLab, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Longer groups show only their first link, the page with all of them. */
const MOST = 12

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [{ notice }, nav, lab] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getLab()])
  const p = lab.points[0]!
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-lab stack">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={lab.logo.height} loading="lazy" src={lab.logo.src} width={lab.logo.width} />
            <address>
              {lab.legalName}
              <span className="line">{p.address}</span>
              <span className="line">{p.town}</span>
            </address>
            <p>
              <a className="phone" href={tel(lab.contact.phone)}>
                {lab.contact.phone}
              </a>
              <a className="phone" href={`mailto:${lab.contact.emails[0]}`}>
                {lab.contact.emails[0]}
              </a>
              {nav.items.filter((i) => i.href).map((i) => (
                <A className="phone" href={i.href!} key={i.href}>
                  {i.label}
                </A>
              ))}
            </p>
          </div>
          {nav.items.filter((i) => i.children).map((i) => {
            const children = i.children as MenuLink[]
            return (
              <nav aria-label={`${i.label}, subsol`} key={i.label}>
                <h2>{i.label}</h2>
                <ul>
                  {(children.length > MOST ? children.slice(0, 1) : children).map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            )
          })}
        </div>
        <p className="footer-notice">
          {notice} <a href={lab.official.url}>{lab.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
