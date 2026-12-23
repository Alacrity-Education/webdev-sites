import { company, menu } from '@/data'
import { joined } from './Text'

export const Footer = () => (
  <footer className="foot">
    <div className="wrap foot-grid">
      <div>
        <h2>{company.legalName}</h2>
        <address>{company.address.map((l) => <span key={l}>{joined(l)}</span>)}</address>
        <p>{joined(company.hours)}<br /><small>{company.hoursNote}</small></p>
      </div>
      <div>
        <h2>Telefon și e-mail</h2>
        <ul>
          {company.mobiles.map((p) => <li key={p.href}><a href={p.href}>{joined(p.label)}</a></li>)}
          <li><a href={company.landline.href}>{joined(company.landline.label)}</a> (tel./fax)</li>
          <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
        </ul>
      </div>
      <nav aria-label="Pagini">
        <h2>Pagini</h2>
        <ul>
          {[...menu.items, menu.cta].map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </nav>
    </div>
    <p className="wrap note">
      Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={company.official}>{company.official.replace(/^https?:\/\/|\/$/g, '')}</a>
    </p>
  </footer>
)
