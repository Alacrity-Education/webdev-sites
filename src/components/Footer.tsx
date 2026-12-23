import { texts } from '@/content'
import { company, menu, phones } from '@/lib/data'
import { PATHS, type Lang } from '@/lib/routes'

export const Footer = ({ lang }: { lang: Lang }) => {
  const { ui } = texts[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p className="footer-name">{company.legalName}</p>
            <p>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</p>
          </div>
          <p>
            {phones(lang).map((p) => <a key={p.href} className="line" href={p.href}>{p.label}</a>)}
            <a className="line" href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <nav aria-label={ui.footerMenu}>
            <ul>
              <li><a href={PATHS[lang].home}>{ui.homeLabel}</a></li>
              {menu(lang).map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </nav>
        </div>
        <p className="disclaimer">
          {ui.disclaimer}{' '}
          <a href={company.official}>www.arix.ro<span aria-hidden="true"> ↗</span><span className="sr"> ({ui.menu.external})</span></a>
        </p>
      </div>
    </footer>
  )
}
