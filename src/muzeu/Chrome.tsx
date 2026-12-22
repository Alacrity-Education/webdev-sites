import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A, Tel, keep } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Muzeul Județean Botoșani, pagina de început">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cladire.svg" alt="" width={91} height={60} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nume.svg" alt="" width={157} height={38} />
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
    </header>
  )
}

/** The museum building stands on the footer; under it, the menu groups again and the unofficial notice. */
export async function SiteFooter() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children)
  return (
    <footer className="site-footer">
      <div className="wrap footer-building" aria-hidden="true">
        <span className="building" />
      </div>
      <div className="footer-ground">
        <div className="wrap">
          <nav className="footer-groups" aria-label="Paginile site-ului">
            {groups.map((g) => (
              <div key={g.label} className={g.children!.length > 8 ? 'is-wide' : undefined}>
                <h2>{g.label}</h2>
                <ul>
                  {g.children!.flatMap((c) =>
                    'children' in c
                      ? c.label === 'GDPR'
                        ? [{ label: 'GDPR', href: '/informatii-publice#gdpr' }]
                        : c.children
                      : [c],
                  ).map((l) => (
                    <li key={l.label}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2>Muzeul</h2>
              <ul>
                <li>
                  <A href="/">Acasă</A>
                </li>
                <li>
                  <A href={nav.cta.href}>{nav.cta.label}</A>
                </li>
                {single.map((l) => (
                  <li key={l.label}>
                    <A href={l.href!}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <address>
            <strong>{m.name}</strong>
            <span>
              Sediu temporar: {keep(m.seat)}, {m.seatNote}, {m.seatPostcode}
            </span>
            <span>
              <Tel n={m.phone} /> · <a href={`mailto:${m.email}`}>{m.email}</a>
            </span>
          </address>
          <p className="unofficial">
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
            <A href={m.official}>muzeubt.ro</A>
          </p>
        </div>
      </div>
    </footer>
  )
}
