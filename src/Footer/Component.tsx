import React from 'react'
import { A, T } from '@/components/Text'
import { getSite } from '@/data/site'
import type { Action, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the pages of the menu, the products and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const { menu, footer } = await getSite(lang)
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <address>
          <strong>AQUA - MONTAJ SRL</strong>
          {footer.contact.map((line) => (
            <p key={line}>
              <T lang={lang}>{line}</T>
            </p>
          ))}
        </address>
        <Links links={menu as Action[]} title={footer.pages} />
        <Links links={footer.products} title={footer.productsTitle} />
        <p className="footer-notice">
          {footer.notice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            aquamontaj.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
