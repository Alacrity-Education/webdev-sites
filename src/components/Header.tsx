import { company, getMenu, getPairs } from '@/data'
import { HOME, T, type Lang } from '@/lib/i18n'
import { LangSwitch } from './LangSwitch'
import { LogoMark, LogoWord } from './Logo'
import { SiteMenu } from './SiteMenu'

export const Header = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap">
        <a href={HOME[lang]} className="brand">
          <LogoMark />
          <LogoWord />
          <span className="sr">{company.name}, {t.homeLink}</span>
        </a>
        <SiteMenu {...getMenu(lang)} strings={t.menu} />
        <LangSwitch to={lang === 'ro' ? 'hu' : 'ro'} label={t.otherLang} title={t.otherLangTitle} pairs={getPairs()} />
      </div>
    </header>
  )
}
