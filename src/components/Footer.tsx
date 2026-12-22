import { getSite } from '@/data'
import { Mark } from './Logo'
import { SmartLink } from './Text'
import { WeekHours } from './WeekHours'

export const Footer = () => {
  const site = getSite()
  const { contact } = site
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-id">
            <Mark size={56} />
            <p>{site.name}</p>
          </div>
          <div>
            <h2>Vizită</h2>
            <address>
              {contact.street}<br />{contact.city}<br />
              <a href={`tel:${contact.phones[0]!.tel}`}>{contact.phones[0]!.number}</a><br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
            <WeekHours hours={site.hours} />
          </div>
          {site.footer.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>{col.links.map((l) => <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>)}</ul>
            </nav>
          ))}
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={site.official}>bjteleorman.ro</a>
        </p>
      </div>
    </footer>
  )
}
