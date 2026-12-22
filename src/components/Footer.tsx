import { getSite } from '@/data'
import { Mark } from './Logo'
import { SmartLink } from './Text'
import { WeekHours } from './WeekHours'

/** Address and hours, then the groups of the main menu as columns. */
export const Footer = () => {
  const site = getSite()
  const { contact } = site
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-id">
            <Mark />
            <p>{site.name}</p>
            <address>
              {contact.street}<br />{contact.city}<br />
              <a href={`tel:${contact.phones[0]!.tel}`}>{contact.phones[0]!.number}</a><br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
            <WeekHours hours={site.hours} />
          </div>
          {site.nav.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <h2>{group.label}</h2>
              <ul>{group.footer.map((l) => <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>)}</ul>
            </nav>
          ))}
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <SmartLink href={site.official}>bjteleorman.ro</SmartLink>
        </p>
      </div>
    </footer>
  )
}
