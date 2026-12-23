import { company, getMenu, getPairs } from '@/data'
import { HOME, T, type Lang } from '@/lib/i18n'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

export const Header = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  return (
    <>
      <div className="topline">
        <div className="wrap">
          {company.phones.map((p, i) => (
            <a key={p.href} href={p.href} className={i ? 'from-tablet' : undefined}><span className="sr">{t.phone}: </span>{p.label}</a>
          ))}
          <a href={`mailto:${company.email}`} className="from-tablet"><span className="sr">{t.email}: </span>{company.email}</a>
          <span className="from-desktop">{company.address[lang].join(', ')}</span>
          <LangSwitch lang={lang} label={t.languages} pairs={getPairs()} />
        </div>
      </div>
      <header className="site-header">
        <div className="wrap">
          <a href={HOME[lang]} className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- linked from the company's website */}
            <img src={company.logo.url} alt={`${company.name}, ${t.homeLink}`} width="152" height="60" />
          </a>
          <SiteMenu {...getMenu(lang)} strings={t.menu} />
        </div>
      </header>
    </>
  )
}
