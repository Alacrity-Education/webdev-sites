import { company, menu } from '@/lib/data'

export const Footer = () => (
  <footer className="site-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div>
          <p className="footer-name">{company.legalName}</p>
          <p>Punct de lucru: {company.workPoint}, {company.city}</p>
          <p>{company.register}, {company.taxId}</p>
        </div>
        <ul>
          <li><a href={company.phone.href}>{company.phone.label}</a></li>
          <li><a href={company.phoneFax.href}>{company.phoneFax.label}</a> (telefon / fax)</li>
          <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
        </ul>
        <nav aria-label="Meniu în subsol">
          <ul>{menu.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
        </nav>
      </div>
      <p className="disclaimer">
        Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={company.official}>{company.official}</a>
      </p>
    </div>
  </footer>
)
