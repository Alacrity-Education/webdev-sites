import React from 'react'
import { A, T } from '@/components/Text'
import { getSite } from '@/data/site'
import type { Action, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Logo, the pages of the menu, contact and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const { menu, footer } = await getSite(lang)
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-logos">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Water Health" height="55" loading="lazy" src="/logo-alb.svg" width="224" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Redox Water Technology" height="45" loading="lazy" src="https://waterhealth.ro/images/redox.png" width="169" />
        </div>
        <nav aria-label={footer.pages}>
          <h2>{footer.pages}</h2>
          <ul>
            {(menu as Action[]).map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </nav>
        <address>
          <h2>{footer.contactTitle}</h2>
          {footer.contact.map((line) => (
            <p key={line}>
              <T lang={lang}>{line}</T>
            </p>
          ))}
        </address>
        <p className="footer-notice">
          {footer.notice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            waterhealth.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
