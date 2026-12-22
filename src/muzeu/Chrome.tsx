import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A } from './ui'

/** The Castle from the museum's emblem, with the name set in the site's own type. */
const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/castel.svg" alt="" width={84} height={52} />
    <span className={light ? 'is-light' : undefined}>
      <small>Muzeul Memorial</small>
      Octavian Goga
    </span>
  </>
)

export async function SiteHeader() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Muzeul Memorial Octavian Goga, pagina de început">
            <Logo />
          </Link>
          <SiteMenu items={nav.items} cta={nav.cta} />
        </div>
      </header>
      <aside className="closed" aria-label="Anunț">
        <p className="wrap">
          <strong>{m.closure.short}</strong> <Link href="/vizitare">Detalii despre vizitare</Link>
        </p>
      </aside>
    </>
  )
}

/** The menu groups again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  const groups = nav.items.filter((g) => g.children)
  const single = nav.items.filter((g) => !g.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav className="footer-groups" aria-label="Paginile site-ului">
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g
                  .children!.flatMap((c) => ('children' in c ? c.children : [c]))
                  .map((l) => (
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
              {[{ label: 'Acasă', href: '/' }, nav.cta, ...single].map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="footer-contact">
          <p className="logo">
            <Logo light />
          </p>
          <address>
            {m.address}
            <br />
            <a href={m.phoneHref}>{m.phone}</a>
            <br />
            <a href={`mailto:${m.email}`}>{m.email}</a>
          </address>
          <ul>
            {nav.footer.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={m.official}>muzeuloctaviangoga.ro</A>
        </p>
      </div>
    </footer>
  )
}
