import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { type Lang, T } from '@/i18n'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { motto: string; address: string[]; languages: { label: string; links: MenuLink[] }; notice: string }

const Links: React.FC<{ label: string; links: MenuLink[]; lang: Lang; wide?: boolean }> = ({ label, links, lang, wide }) => (
  <nav aria-label={label} className={wide ? 'wide' : undefined}>
    <h2>{label}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href} lang={lang}>
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [all, nav] = await Promise.all([getGlobal<Record<Lang, FooterData>>('footer'), getGlobal<Record<Lang, Nav>>('header')])
  const f = all[lang]
  const { items } = nav[lang]
  const groups = items.filter((i) => i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Davidson" height="88" loading="lazy" src="/images/davidson.svg" width="130" />
            <p className="motto">{f.motto}</p>
            <Paragraphs lang={lang} text={f.address} />
          </address>
          {groups.map((g) => (
            <Links key={g.label} label={g.label} lang={lang} links={g.children!.filter((c) => !('children' in c)) as MenuLink[]} />
          ))}
          <Links label={T[lang].pages} lang={lang} links={items.filter((i) => !i.children) as MenuLink[]} />
          <Links label={f.languages.label} lang={lang} links={f.languages.links} />
          {groups
            .flatMap((g) => g.children!.filter((c): c is MenuGroup => 'children' in c))
            .map((g) => (
              <Links key={g.label} label={g.label} lang={lang} links={g.children} wide />
            ))}
        </div>
        <p className="footer-notice">
          {f.notice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            davidson.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
