import React from 'react'

import { getFooter, getNav } from '@/site/data'
import type { LinkItem, NavGroup } from '@/site/types'
import { A } from '@/site/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

const flat = (children: (LinkItem | NavGroup)[]): LinkItem[] =>
  children.flatMap((c) => ('children' in c ? c.children : [c]))

/** The columns are the header's groups, in the same order. */
export async function Footer() {
  const [{ items }, { social }] = await Promise.all([getNav(), getFooter()])
  const single = items.filter((i) => !i.children) as LinkItem[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {items.map(
            (item) =>
              item.children && (
                <nav
                  aria-label={`${item.label}, în subsol`}
                  data-long={flat(item.children).length > 8 || undefined}
                  key={item.label}
                >
                  <h2>{item.label}</h2>
                  <ul>
                    {flat(item.children).map((l) => (
                      <li key={l.label}>
                        <A href={l.href}>{l.label}</A>
                      </li>
                    ))}
                  </ul>
                </nav>
              ),
          )}
        </div>
        <div className="footer-contact">
          <address>
            <strong>Regia Națională a Pădurilor – Romsilva</strong>
            <br />
            <strong>Administrația Parcului Natural Comana R.A.</strong>
            <br />
            DJ 411 – DJ 412A, comuna Comana, județul Giurgiu, 087055
            <br />
            <a href="tel:+40372998863">0372 998 863</a>
            {' · '}
            <a href="mailto:comanaparc@gmail.com">comanaparc@gmail.com</a>
          </address>
          <ul className="social">
            {[...single, ...social].map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>comanaparc.wixsite.com/parc-comana</A>
        </p>
      </div>
    </footer>
  )
}
