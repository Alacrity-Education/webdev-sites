import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A, Fins, Tel, keep } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Muzeul Județean „Ștefan cel Mare” Vaslui, pagina de început">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/emblema.svg" alt="" width={62} height={62} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nume.svg" alt="" width={173} height={48} />
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
    </header>
  )
}

/** The menu groups again, the address, and the unofficial notice. */
export async function SiteFooter() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  const groups = nav.items.filter((i) => i.children)
  const single = [nav.cta, ...nav.items.filter((i) => !i.children)]
  return (
    <footer className="site-footer">
      <Fins />
      <div className="footer-ground">
        <div className="wrap">
          <nav className="footer-groups" aria-label="Paginile site-ului">
            {groups.map((g) => (
              <div key={g.label} className={g.children!.length > 8 ? 'is-wide' : undefined}>
                <h2>{g.label}</h2>
                <ul>
                  {g.children!.flatMap((c) => ('children' in c ? c.children : [c])).map((l) => (
                    <li key={l.label}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2>Informații</h2>
              <ul>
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
              {keep(m.address)}, {m.postcode}
            </span>
            <span>
              <Tel n={m.phone} /> · <a href={`mailto:${m.email}`}>{m.email}</a> · <A href={m.facebook}>Facebook</A>
            </span>
          </address>
          <p className="unofficial">
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
            <A href={m.official} className="nowrap">
              muzeu-vaslui.ro
            </A>
          </p>
        </div>
      </div>
    </footer>
  )
}
