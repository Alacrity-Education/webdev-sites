import { company, getMenu } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import { SmartLink } from './Text'

export const Footer = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        {/* The house of the logo, standing on the edge of the footer. */}
        <svg aria-hidden="true" className="footer-roof" viewBox="0 0 304 93" width="196" height="60"><path d="M0 93 131 3l22 12V0h18v25l133 67v1Z" /></svg>
        <div className="footer-grid">
          <div>
            <h2>{company.legalName[lang]}</h2>
            <p>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</p>
          </div>
          <div>
            <h2>{t.phone}, {t.email.toLowerCase()}</h2>
            <p>
              <a className="line" href={company.phone.href}>{company.phone.label[lang]}</a>
              <a className="line" href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
          <nav aria-label={t.footerMenu}>
            <h2>{t.footerMenu}</h2>
            <ul>{getMenu(lang).items.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="disclaimer">{t.disclaimer} <SmartLink lang={lang} href={company.official[lang]}>baumont.ro</SmartLink></p>
      </div>
    </footer>
  )
}
