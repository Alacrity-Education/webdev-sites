import { company, getMenu, getPairs } from '@/data'
import { HOME, T, type Lang } from '@/lib/i18n'
import { LangSwitch } from './LangSwitch'
import { Logo } from './Logo'
import { SiteMenu } from './SiteMenu'

export const Header = ({ lang }: { lang: Lang }) => (
  <header className="site-header">
    <div className="wrap">
      <a href={HOME[lang]} className="brand" aria-label={`${company.name}, ${T[lang].homeLink}`}><Logo /></a>
      <LangSwitch lang={lang} pairs={getPairs()} />
      <SiteMenu {...getMenu(lang)} strings={T[lang].menu} />
    </div>
  </header>
)
