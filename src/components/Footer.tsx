import { company, getMenu } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import { SmartLink } from './Text'

export const Footer = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  const { items, cta } = getMenu(lang)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{t.workplace}</h2>
            <p>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</p>
            <p>
              <a className="line" href={company.phone.href}>{company.phone.label}</a>
              <a className="line" href={`mailto:${company.email}`}>{company.email}</a>
              <SmartLink lang={lang} href={company.facebook}>Facebook</SmartLink>
            </p>
          </div>
          <div>
            <h2>{t.company}</h2>
            <p>
              <span className="line">{company.legalName}</span>
              <span className="line">{t.taxId}: {company.taxId}</span>
              <span className="line">{t.registry}: {company.registry}</span>
            </p>
          </div>
          <nav aria-label={t.footerMenu}>
            <h2>{t.footerMenu}</h2>
            <ul>{[...items, cta].map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
          </nav>
        </div>
        <p>{t.eu} <SmartLink lang={lang} href={company.euNotice}>{t.euLink}</SmartLink></p>
        <p className="disclaimer">
          {t.disclaimer} <SmartLink lang={lang} href={company.official[lang]}>{company.official[lang].replace(/^https:\/\/|\/$/g, '')}</SmartLink>
        </p>
      </div>
    </footer>
  )
}
