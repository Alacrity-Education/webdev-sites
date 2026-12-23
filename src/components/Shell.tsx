import type { ReactNode } from 'react'
import { CATEGORIES, href, PERSON_ID, ROUTES, site, type Lang } from '@/site/routes'
import { T } from '@/site/strings'
import { SiteMenu, type MenuItem, type MenuLink } from './SiteMenu'
import '@/app/site-menu.css'

const menu = (lang: Lang): MenuItem[] => {
  const n = T[lang].nav
  return [
    { label: n.home, href: href('home', lang) },
    { label: n.about, href: href('about', lang) },
    {
      label: n.products,
      children: [
        { label: n.all, href: href('products', lang) },
        ...CATEGORIES.map((c) => ({ label: c.name[lang], href: href(c.key, lang) })),
      ],
    },
    { label: n.horeca, href: href('horeca', lang) },
    { label: n.person, href: `${href('contact', lang)}#${PERSON_ID[lang]}` },
    { label: n.contact, href: href('contact', lang) },
  ]
}

const Languages = ({ lang, page }: { lang: Lang; page: string }) => (
  <span aria-label={T[lang].langs} className="langs" role="group">
    {(['ro', 'en'] as const).map((l) => (
      <a aria-current={l === lang ? 'true' : undefined} href={ROUTES[page][l]} hrefLang={l} key={l} lang={l}>
        <span aria-hidden="true">{l.toUpperCase()}</span>
        <span className="sr">{l === 'ro' ? 'Română' : 'English'}</span>
      </a>
    ))}
  </span>
)

const Footer = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  const items = menu(lang)
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img alt="Aticream" className="footer-logo" height="372" src="/logo-alb.svg" width="468" />
          <address>
            <strong>{site.company}</strong>
            {site.address[lang].map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
        </div>
        <nav aria-label={t.pages}>
          <h2>{t.pages}</h2>
          <ul>
            {items
              .filter((i) => i.href)
              .map((i) => (
                <li key={i.label}>
                  <a href={i.href}>{i.label}</a>
                </li>
              ))}
          </ul>
        </nav>
        <nav aria-label={t.nav.products}>
          <h2>{t.nav.products}</h2>
          <ul>
            {(items.find((i) => i.children)!.children as MenuLink[]).map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>{t.phoneFax}</h2>
          <ul>
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a className="nw" href={`tel:${p.tel}`}>
                  {p.text}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="wrap notice">
        {t.notice} <a href={site.official}>aticream.ro</a>
      </p>
    </footer>
  )
}

export const Shell = ({ lang, page, children }: { lang: Lang; page: string; children: ReactNode }) => {
  const t = T[lang]
  const phone = site.phones[0]
  return (
    <>
      <header className="header">
        <div className="wrap header-row">
          <a className="logo" href={href('home', lang)}>
            <img alt={t.logo} height="372" src="/logo.svg" width="468" />
          </a>
          <SiteMenu
            cta={{ label: `${t.call}: ${phone.text}`, href: `tel:${phone.tel}` }}
            extra={<Languages lang={lang} page={page} />}
            items={menu(lang)}
            strings={t.menu}
          />
        </div>
      </header>
      <main id="content">{children}</main>
      <Footer lang={lang} />
    </>
  )
}
