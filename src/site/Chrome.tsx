import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A, keep } from './ui'

const SEAL = 'https://www.mncr.ro/templates/standard/img/mncrlogo.png'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Acasă: Muzeul Național al Carpaților Răsăriteni">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SEAL} alt="" width={64} height={64} />
          <span>
            Muzeul Național al
            <br />
            Carpaților Răsăriteni
          </span>
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
    </header>
  )
}

/** The menu again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  const groups = nav.items.filter((i) => i.children)
  const plain = [{ label: 'Acasă', href: '/' }, nav.cta, ...nav.items.filter((i) => !i.children)]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <h2>{m.name}</h2>
            <p lang="hu">Keleti Kárpátok Nemzeti Múzeum</p>
            <address>
              {keep(m.address)}
              <br />
              <a href={m.phoneHref}>{keep(m.phone)}</a>
              <br />
              <a href={`mailto:${m.email}`}>{m.email}</a>
            </address>
            <ul className="inline-list">
              {plain.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
            <ul className="inline-list">
              {m.social.map((s) => (
                <li key={s.href}>
                  <A href={s.href}>{s.label}</A>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Paginile site-ului">
            {groups.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {g.children!
                    .flatMap((c) => ('children' in c ? c.children : [c]))
                    .map((l) => (
                      <li key={l.label + l.href}>
                        <A href={l.href}>{l.label}</A>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={m.official}>mncr.ro</A>
        </p>
      </div>
    </footer>
  )
}
