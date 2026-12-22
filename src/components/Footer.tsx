import { getSite } from '@/data'
import { SmartLink } from './Text'
import { WeekHours } from './WeekHours'

/** Address and hours, then the groups of the main menu. Paper flowers stand on a row of books, as on the library's shelves. */
export const Footer = () => {
  const site = getSite()
  const { contact } = site
  return (
    <footer className="site-footer">
      <div className="shelf" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- vector drawing */}
        <div className="wrap"><img src="/flori.svg" alt="" width="432" height="140" loading="lazy" /></div>
      </div>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-id">
            <h2>{site.name}</h2>
            <address>{contact.street}<br />{contact.building}<br />{contact.city}</address>
            <WeekHours hours={site.hours} />
            <p><SmartLink href={site.cta.href}>{site.cta.label}</SmartLink></p>
          </div>
          {site.nav.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <h2>{group.label}</h2>
              <ul>
                {group.children?.flatMap((c) => ('children' in c ? c.children : [c])).map((l) => (
                  <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <SmartLink href={site.official.href}>{site.official.label}</SmartLink>. Arhiva activităților:{' '}
          <SmartLink href={site.blog.href}>{site.blog.label}</SmartLink>.
        </p>
      </div>
    </footer>
  )
}
