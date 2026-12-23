import React from 'react'
import { Show } from '@/components/Show'
import { A, Mails, Phones } from '@/components/ui'
import { getFooter, getMenu, getSite } from '@/data/site'
import type { MenuLink } from '@/Header/SiteMenu'
import { UI } from '@/i18n'
import { today } from '@/utilities/site'

const t = UI.ro

/** One column for each group of the menu, with the address and phones of that business, then the notice. */
export async function Footer() {
  const [site, menu, footer] = [await getSite(), await getMenu(), await getFooter()]
  const groups = menu.items.filter((i) => i.children)
  return (
    <footer className="site-footer">
      <nav aria-label={t.footerMenu} className="wrap footer-grid">
        {groups.map((g) => {
          const unit = site.units.find((u) => u.id === (g as { unit?: string }).unit)!
          return (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <address>{unit.address}</address>
              <Phones phones={unit.phones.slice(0, 2)} />
              <Mails emails={unit.emails.slice(0, 1)} />
              <ul className="footer-links">
                {(g.children as (MenuLink & { until?: string })[]).map((l) => (
                  <Show built={today()} key={l.href} until={l.until}>
                    <li>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  </Show>
                ))}
              </ul>
            </div>
          )
        })}
      </nav>
      <div className="wrap footer-note">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" height="56" src="/mark.svg" width="56" />
        <p>
          {footer.notice} <A href={site.official}>{site.officialLabel}</A>
        </p>
      </div>
    </footer>
  )
}
