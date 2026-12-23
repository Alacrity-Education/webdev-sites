import { company, getMenu, getPairs } from '@/data'
import { HOME, T, type Lang } from '@/lib/i18n'
import { LangSwitch } from './LangSwitch'
import { Logo } from './Logo'
import { SiteMenu } from './SiteMenu'

export const Header = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap">
        <a href={HOME[lang]} className="brand" aria-label={`Baumont construction, ${t.homeLink}`}><Logo /></a>
        <SiteMenu {...getMenu(lang)} strings={t.menu} />
        <LangSwitch lang={lang} label={t.languages} pairs={getPairs()} />
      </div>
    </header>
  )
}
