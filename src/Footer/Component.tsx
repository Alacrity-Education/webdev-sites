import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getNav } from '@/data/site'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same pages as the menu, and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [nav, c] = await Promise.all([getNav(lang), getContact(lang)])
  const en = lang === 'en'
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{c.legal}</p>
          </div>
          <address>
            <h2>Contact</h2>
            <p>{c.address.map((l) => <span key={l}>{joined(l)}</span>)}</p>
            <p>
              <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <nav aria-label={en ? 'Pages' : 'Pagini'}>
            <h2>{en ? 'Pages' : 'Pagini'}</h2>
            <ul>
              {nav.items.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
              <li>
                <a href={en ? '/' : '/en'} hrefLang={en ? 'ro' : 'en'} lang={en ? 'ro' : 'en'}>
                  {en ? 'Română' : 'English'}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {en
            ? 'Redesign proposal made by Alacrity. Unofficial site; official site: '
            : 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: '}
          <A href={OFFICIAL_URL} lang={lang}>
            {OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}
          </A>
        </p>
      </div>
    </footer>
  )
}
