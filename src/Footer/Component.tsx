import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { getFooter, getMenu, type Lang } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'
import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'

const flat = (item: MenuItem): MenuLink[] => (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

/** The menu again (from header.json), contact details and the notice. */
export async function Footer({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const items = await getMenu(lang)
  const c = await getFooter()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            <Logo lang={lang} />
            <address>
              {c.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              <a href={c.phoneHref}>{nb(c.phone)}</a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </address>
          </div>
          {items
            .filter((i) => i.children)
            .map((i) => (
              <nav key={i.label} aria-label={`${i.label} (${en ? 'footer' : 'subsol'})`}>
                <h2>{i.label}</h2>
                <ul>
                  {flat(i).map((l) => (
                    <li key={l.label}>
                      <A href={l.href}>{nb(l.label)}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
        </div>
        <p className="site-footer__links">
          <A href={en ? '/en/contact' : '/contact'}>Contact</A>
          <A href={`https://apdp.ro/${en ? 'en/privacy-policy' : 'ro/politica-de-confidentialitate'}/`}>
            {en ? 'Privacy policy' : 'Politica de confidențialitate'}
          </A>
        </p>
        <p className="site-footer__note">
          {en
            ? 'Redesign proposal by Alacrity. Unofficial site; official site:'
            : 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:'}{' '}
          <A href={c.official}>apdp.ro</A>
        </p>
      </div>
    </footer>
  )
}
