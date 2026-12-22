import { getSite } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { MenuLink } from './SiteMenu'
import { Inline, SmartLink } from './Text'

/** The groups of the main menu again; a group with headings inside takes a whole row. */
export const Footer = ({ lang }: { lang: Lang }) => {
  const site = getSite(lang)
  const list = (links: MenuLink[]) => (
    <ul>
      {links.map((l) => <li key={l.label + l.href}><SmartLink lang={lang} href={l.href}>{l.label}</SmartLink></li>)}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-id">
          <h2>{T[lang].name}</h2>
          <ul>{site.about.map((line) => <li key={line}><Inline lang={lang} text={line} /></li>)}</ul>
        </div>
        <div className="footer-grid">
          {site.nav.map((group) => {
            const parts = group.children!.filter((c) => 'children' in c)
            return (
              <nav key={group.label} aria-label={group.label} className={parts.length ? 'wide' : undefined}>
                <h2>{group.label}</h2>
                {parts.length
                  ? <div className="footer-parts">{parts.map((p) => <div key={p.label}><h3>{p.label}</h3>{list(p.children)}</div>)}</div>
                  : list(group.children as MenuLink[])}
              </nav>
            )
          })}
        </div>
        <p className="disclaimer">
          {T[lang].disclaimer} <SmartLink lang={lang} href={site.official.href}>{site.official.label}</SmartLink>
        </p>
      </div>
    </footer>
  )
}
