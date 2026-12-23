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
            <h2>{company.legalName[lang]}</h2>
            <p>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</p>
          </div>
          <div>
            <h2>{t.phone}, {t.email.toLowerCase()}</h2>
            <p>
              {company.phones.map((p) => <a key={p.href} className="line" href={p.href}>{p.label}</a>)}
              <a className="line" href={`mailto:${company.email}`}>{company.email}</a>
              <SmartLink lang={lang} href={company.facebook}>Facebook</SmartLink>
            </p>
          </div>
          <nav aria-label={t.footerMenu}>
            <h2>{t.footerMenu}</h2>
            <ul>{[...items, cta].map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="disclaimer">
          {t.disclaimer} <SmartLink lang={lang} href={company.official[lang]}>stoneharghita.ro</SmartLink>
        </p>
      </div>
    </footer>
  )
}
