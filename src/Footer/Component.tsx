import React from 'react'

import { getGlobal, type FooterData } from '@/components/ccs/content'
import { A } from '@/components/ccs/ui'
import { Logo } from '@/components/Logo/Logo'

export async function Footer() {
  const { columns, contact, disclaimer } = await getGlobal<FooterData>('footer')
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__contact">
          <Logo className="site-footer__logo" />
          <address>
            {contact.address}
            <br />
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            <a href={contact.facebook} rel="noopener">
              Facebook CCS Iași
            </a>
          </address>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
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
      <p className="wrap site-footer__note">
        {disclaimer.text}{' '}
        <a href={disclaimer.href} rel="noopener">
          {disclaimer.label}
        </a>
      </p>
    </footer>
  )
}
