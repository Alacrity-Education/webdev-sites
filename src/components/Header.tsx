import Link from 'next/link'

import { getSite } from '@/data'
import { SiteMenu } from './SiteMenu'

export const Header = () => {
  const { nav, cta } = getSite()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Biblioteca Orășenească „Gheorghe Ittu” Petrila, pagina principală">
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo */}
          <img src="/logo.svg" alt="" width="60" height="60" />
          <span>Biblioteca Orășenească <b>„Gheorghe Ittu” Petrila</b></span>
        </Link>
        <SiteMenu items={nav} cta={cta} />
      </div>
    </header>
  )
}
