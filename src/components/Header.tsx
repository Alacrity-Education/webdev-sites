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
          <a href={company.phone.href}><span className="sr">{t.phone}: </span>{company.phone.label}</a>
          <a href={`mailto:${company.email}`} className="from-tablet"><span className="sr">{t.email}: </span>{company.email}</a>
          <span className="from-desktop">{company.address[lang].join(', ')}</span>
          <LangSwitch to={lang === 'ro' ? 'hu' : 'ro'} label={t.otherLang} title={t.otherLangTitle} pairs={getPairs()} />
        </div>
      </div>
      <header className="site-header">
        <div className="wrap">
          <a href={HOME[lang]} className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- linked from the company's website */}
            <img src={company.logo.url} alt={`${company.name}, ${t.homeLink}`} width="125" height="60" />
          </a>
          <SiteMenu {...getMenu(lang)} strings={t.menu} />
        </div>
      </header>
    </>
  )
}
