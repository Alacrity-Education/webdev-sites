import { getSite } from '@/data'
import { BASE, T, type Lang } from '@/lib/i18n'
import { Inline, SmartLink } from './Text'

/** The groups of the main menu again, and what each language version contains. */
export const Footer = ({ lang }: { lang: Lang }) => {
  const site = getSite(lang)
  const single = site.nav.filter((i) => !i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-id">
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo */}
          <img src="/emblem-white.svg" alt="" width="88" height="88" />
          <div>
            <h2>{T[lang].name}</h2>
            {site.about.map((line) => <p key={line}><Inline lang={lang} text={line} /></p>)}
          </div>
        </div>
        <div className="footer-grid">
          {site.nav.filter((i) => i.children).map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <h2>{group.label}</h2>
              <ul>
                {group.children!.flatMap((c) => ('children' in c ? c.children : [c])).map((l) => (
                  <li key={l.href + l.label}><SmartLink lang={lang} href={l.href}>{l.label}</SmartLink></li>
                ))}
              </ul>
            </nav>
          ))}
          <ul className="footer-single">
            {[...single, site.cta].map((l) => <li key={l.label}><SmartLink lang={lang} href={l.href!}>{l.label}</SmartLink></li>)}
          </ul>
        </div>
        <ul className="footer-langs">
          {site.versions.map((v) => (
            <li key={v.lang}>
              <a href={BASE[v.lang] || '/'} hrefLang={v.lang} lang={v.lang} aria-current={v.lang === lang ? 'true' : undefined}>{T[v.lang].own}</a> {v.text}
            </li>
          ))}
        </ul>
        <p className="disclaimer">
          {T[lang].disclaimer} <SmartLink lang={lang} href={site.official.href}>{site.official.label}</SmartLink>
        </p>
      </div>
    </footer>
  )
}
