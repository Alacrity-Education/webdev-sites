import { getSite } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import { Inline, SmartLink } from './Text'

/** The groups of the main menu again. The top edge is drawn like the open book in the logo. */
export const Footer = ({ lang }: { lang: Lang }) => {
  const site = getSite(lang)
  const single = site.nav.filter((i) => !i.children)
  return (
    <footer className="site-footer">
      <svg className="book-edge" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0C240 0 460 14 600 52C740 14 960 0 1200 0V60H0Z" />
      </svg>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-id">
            <h2>{T[lang].name}</h2>
            {site.about.map((line) => <p key={line}><Inline lang={lang} text={line} /></p>)}
            <ul>
              {[...single, site.cta].map((l) => (
                <li key={l.label}><SmartLink lang={lang} href={l.href!}>{l.label}</SmartLink></li>
              ))}
            </ul>
          </div>
          {site.nav.filter((i) => i.children).map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <h2>{group.label}</h2>
              <ul>
                {group.children!.flatMap((c) => ('children' in c ? c.children : [c])).map((l) => (
                  <li key={l.href}><SmartLink lang={lang} href={l.href}>{l.label}</SmartLink></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="disclaimer">
          {T[lang].disclaimer} <SmartLink lang={lang} href={site.official.href}>{site.official.label}</SmartLink>
        </p>
      </div>
    </footer>
  )
}
