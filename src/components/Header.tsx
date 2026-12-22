import { getPairs, getSite } from '@/data'
import { T, home, type Lang } from '@/lib/i18n'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

/** Name, languages and opening hours in the first row; the museum's own menu in the second. */
export const Header = ({ lang }: { lang: Lang }) => {
  const { nav, cta } = getSite(lang)
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap">
        <a href={home(lang)} className="brand" aria-label={`${t.name}, ${t.home}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo */}
          <img src="/logo.svg" alt="" width="78" height="80" />
          <span className="brand-name">{t.brand[0]} <span>{t.brand[1]}</span></span>
          <span className="brand-town">{t.brand[2]}</span>
        </a>
        <LangSwitch lang={lang} label={t.langs} pairs={getPairs()} />
        <a href={cta.href} className="button bar-cta">{cta.label}</a>
        <SiteMenu items={nav} cta={cta} strings={t.menu} />
      </div>
    </header>
  )
}
