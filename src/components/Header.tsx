import { company, menu } from '@/data'
import { Mark } from './Mark'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="bar">
    <div className="wrap bar-row">
      <a href="/" className="logo">
        <Mark />
        <span>
          <strong>Marmoserv</strong>
          <small>Marmură &amp; Granit</small>
          <span className="sr">, prima pagină</span>
        </span>
      </a>
      <a className="bar-phone" href={company.mobiles[0]!.href}>{company.mobiles[0]!.label.replaceAll(' ', '\u00a0')}</a>
      <SiteMenu items={menu.items} cta={menu.cta} />
    </div>
  </header>
)
