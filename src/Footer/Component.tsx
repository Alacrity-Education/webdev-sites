import React from 'react'
import { A, tel } from '@/components/ui'
import { getCompany, getMenu } from '@/data/site'
import { Logo } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'

const flat = (item: MenuItem): MenuLink[] => (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

/** Contact details, the menu again and the notice. */
export async function Footer({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const [items, c] = [await getMenu(lang), await getCompany()]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-contact">
          <div>
            <p className="logo">
              <Logo />
            </p>
            <address>
              {c.name}
              {c.address[lang].map((l) => (
                <React.Fragment key={l}>
                  <br />
                  {l}
                </React.Fragment>
              ))}
            </address>
          </div>
          <p>
            <a className="big" href={tel(c.phone)}>
              {c.phone}
            </a>
            <br />
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <p>
            <a className="button button-light" href={en ? '/en/contact' : '/contact'}>
              {en ? 'Ask for an offer' : 'Cere ofertă'}
            </a>
          </p>
        </div>
        <div className="footer-menu">
          {items.map((i) => (
            <nav aria-label={`${i.label} (${en ? 'footer' : 'subsol'})`} key={i.label}>
              <h2>{i.label}</h2>
              <ul>
                {flat(i).map((l) => (
                  <li key={l.label + l.href}>
                    <A href={l.href} lang={lang}>
                      {l.label}
                    </A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-note">
          {en
            ? 'Redesign proposal by Alacrity. Unofficial site; official site:'
            : 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:'}{' '}
          <A href={c.official} lang={lang}>
            www.evidecor.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
