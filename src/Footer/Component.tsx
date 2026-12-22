import React from 'react'

import { getGlobal, type FooterData, type HeaderData } from '@/components/ccs/content'
import { A } from '@/components/ccs/ui'
import { Logo } from '@/components/Logo/Logo'

/** The menu's groups as columns (from header.json), then contact details and the notice. */
export async function Footer() {
  const { items, cta } = await getGlobal<HeaderData>('header')
  const { contact, disclaimer, about } = await getGlobal<FooterData>('footer')
  const columns = [
    ...items
      .filter((i) => i.children)
      .map((i) => ({
        title: i.label,
        links: i.children!.flatMap((c) => ('children' in c ? c.children : [c])),
      })),
    {
      title: 'CCS Iași',
      links: [...items.flatMap((i) => (i.href ? [{ label: i.label, href: i.href }] : [])), cta],
    },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__menu">
          {columns.map((c) => (
            <nav key={c.title} aria-label={`${c.title} (subsol)`}>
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
        <div className="site-footer__contact">
          <Logo className="site-footer__logo" />
          <address>
            <span>{contact.address}</span>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <A href={contact.facebook}>Facebook CCS Iași</A>
          </address>
        </div>
        <p className="site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>.{' '}
          <A href={about.href}>{about.label}</A>
        </p>
      </div>
    </footer>
  )
}
