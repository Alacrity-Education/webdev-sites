import { getPairs, getSite } from '@/data'
import { BASE, T, type Lang } from '@/lib/i18n'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

export const Header = ({ lang }: { lang: Lang }) => {
  const { nav, cta } = getSite(lang)
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap">
        <a href={BASE[lang] || '/'} className="brand" aria-label={`${t.name}, ${t.home}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo */}
          <img src="/logo.svg" alt="" width="74" height="55" />
          <span>{t.brand[0]}<b>{t.brand[1]}</b></span>
        </a>
        <SiteMenu items={nav} cta={cta} strings={t.menu} />
        <LangSwitch to={lang === 'ro' ? 'hu' : 'ro'} label={t.otherLang} title={t.otherLangTitle} pairs={getPairs()} />
      </div>
    </header>
  )
}
