import { company, getMenu, pagePath, say } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import { Logo } from './Logo'
import { SmartLink } from './Text'

export const Footer = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  const products = getMenu(lang).items.find((i) => i.children)!
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo mono />
            <h2 className="footer-name">{company.legalName}</h2>
            <p>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</p>
          </div>
          <div>
            {company.desks.map((d) => (
              <p key={d.id}>
                <span className="line">{say(d.title, lang)}</span>
                <a className="big-link" href={d.phone.href}>{d.phone.label}</a>
              </p>
            ))}
            <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
          </div>
          <nav aria-label={t.pages}>
            <h2>{t.pages}</h2>
            <ul>
              {getMenu(lang).items.map((l) => <li key={l.label}><a href={l.href ?? pagePath(lang, 'products')}>{l.label}</a></li>)}
              {company.officialLinks.map((l) => (
                <li key={l.href}><SmartLink lang={lang} href={l.href}>{say(l.label, lang)}</SmartLink></li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.categories} className="footer-products">
            <h2>{products.label}</h2>
            <ul>
              {products.children!.slice(1).map((l) => 'href' in l && <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </nav>
        </div>
        <p className="disclaimer">
          {t.disclaimer} <SmartLink lang={lang} href={say(company.official, lang)}>termoplusind.ro</SmartLink>
        </p>
      </div>
    </footer>
  )
}
