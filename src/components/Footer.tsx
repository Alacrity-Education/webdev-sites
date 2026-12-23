import { company, getMenu } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import { LogoWord } from './Logo'
import { SmartLink } from './Text'

/** The footer repeats the menu: single pages in one column, each group in its own. */
export const Footer = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  const { items, cta } = getMenu(lang)
  const single = [...items.filter((i) => i.href), cta]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <LogoWord />
            <p className="motto">{t.motto}</p>
            <p>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</p>
            <p>
              {company.phones.map((p) => <a key={p.href} className="line" href={p.href}>{p.label}</a>)}
              <a className="line" href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
          {items.filter((i) => i.children).map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>{g.children!.map((l) => 'href' in l && <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <h2>{company.name}</h2>
            <ul>{single.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
        </div>
        <p className="disclaimer">
          {t.disclaimer} <SmartLink lang={lang} href={company.official[lang]}>doczygranit.ro</SmartLink>
        </p>
      </div>
    </footer>
  )
}
