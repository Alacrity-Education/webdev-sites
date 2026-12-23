import type { Metadata } from 'next'

import { row } from '@content/photos'
import { Gap, Head, Offer, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Produse și servicii',
  description: 'Transport rutier de mărfuri generale, în întreaga țară și în Europa. Contactați GRIGMAN Spedition pentru o ofertă.',
}

export default function Page() {
  return (
    <>
      <Head title="Produse și servicii"><p>Transport rutier de mărfuri generale, în întreaga țară și în Europa.</p></Head>
      <div className="wrap section two">
        <div>
          <dl className="lines">
            <div><dt>Serviciu</dt><dd>Transport rutier de mărfuri</dd></div>
            <div><dt>Marfă</dt><dd>Mărfuri generale</dd></div>
            <div><dt>Intern</dt><dd>În întreaga țară</dd></div>
            <div><dt>Internațional</dt><dd>În Europa</dd></div>
            <div><dt>Experiență</dt><dd>10 ani, la nivelul anului 2012</dd></div>
          </dl>
          <div className="after"><Gap>numărul de camioane, tipurile de semiremorci, capacitatea de încărcare și țările deservite</Gap></div>
        </div>
        <div className="prose">
          <Picture photo={row} sizes="(max-width: 860px) 100vw, 580px" />
          <p className="motto">Cu noi marfa ajunge la destinație. Contactați-ne cu încredere!</p>
        </div>
      </div>
      <Offer />
    </>
  )
}
