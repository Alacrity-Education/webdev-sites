import { company, menu } from '@/lib/data'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="site-header">
    <div className="wrap">
      <a href="/" className="brand" aria-label="Media-Trans, pagina principală">MEDIA-TRANS</a>
      <a href={company.phone.href} className="bar-call" aria-label={`Sunați la ${company.phone.label}`}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path fill="currentColor" d="M7 2 4 3C2 9 5 14 8 17s7 5 13 4l1-4-5-3-3 2c-2-1-5-4-6-6l2-3z" />
        </svg>
      </a>
      <SiteMenu items={menu} cta={{ label: company.phone.label, href: company.phone.href }} />
    </div>
  </header>
)
