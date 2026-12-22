import { getSite } from '@/data'
import { Address } from './Address'
import { SmartLink } from './Text'
import { WeekHours } from './WeekHours'

/** Address and hours, then the main menu again. The six little libraries of the town's parks stand on its edge. */
export const Footer = () => {
  const site = getSite()
  const { phone, emails, channels } = site.contact
  const single = site.nav.filter((i) => !i.children)
  const lists = [
    ...site.nav.filter((i) => i.children).map((g) => ({
      label: g.label,
      links: g.children!.flatMap((c) => ('children' in c ? c.children : [c])),
    })),
    { label: 'Ne găsești și pe', links: channels },
  ]
  return (
    <footer className="site-footer">
      <div className="houses" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- vector drawing */}
        <div className="wrap"><img src="/casute.svg" alt="" width="852" height="144" loading="lazy" /></div>
      </div>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-id">
            <h2>{site.name}</h2>
            <Address />
            <WeekHours hours={site.hours} />
            <p><SmartLink href={phone.href}>{phone.label}</SmartLink><br /><SmartLink href={emails[0]!.href}>{emails[0]!.label}</SmartLink></p>
            <p><SmartLink href={site.cta.href}>{site.cta.label}</SmartLink></p>
          </div>
          {lists.map((group, i) => (
            <nav key={group.label} aria-label={group.label}>
              <h2>{group.label}</h2>
              <ul>
                {group.links.map((l) => <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>)}
              </ul>
              {i === lists.length - 1 && (
                <ul className="single">
                  {single.map((l) => <li key={l.href}><SmartLink href={l.href!}>{l.label}</SmartLink></li>)}
                </ul>
              )}
            </nav>
          ))}
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <SmartLink href={site.official.href}>{site.official.label}</SmartLink>
        </p>
      </div>
    </footer>
  )
}
