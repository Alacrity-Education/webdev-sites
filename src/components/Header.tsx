import { texts } from '@/content'
import { menu, phones } from '@/lib/data'
import { PATHS, type Lang } from '@/lib/routes'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

export const Header = ({ lang }: { lang: Lang }) => {
  const { ui } = texts[lang]
  const [phone] = phones(lang)
  return (
    <header className="site-header">
      <div className="wrap">
        <a href={PATHS[lang].home} className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img src="/logo.svg" alt={`ARIX, ${ui.home}`} width="183" height="44" />
        </a>
        <a href={phone.href} className="bar-call" aria-label={`${ui.call} ${phone.label}`}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path fill="currentColor" d="M6.6 2.5 10 7 8 10c1.2 2.5 3.5 4.8 6 6l3-2 4.5 3.400c0 2.300-1.900 4.100-4.200 4.100C9.600 21.500 2.500 14.400 2.500 6.700c0-2.300 1.800-4.200 4.100-4.200z" />
          </svg>
        </a>
        <SiteMenu
          items={menu(lang)}
          cta={{ label: phone.label, href: phone.href }}
          extra={<LangSwitch lang={lang} label={ui.languages} />}
          strings={ui.menu}
        />
      </div>
    </header>
  )
}
