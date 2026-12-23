import type { Metadata } from 'next'

import { HOW, href, service, WHAT } from '@content/services'
import { photos } from '@content/photos'
import { OfferBand, PageHead, Pic } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Servicii transport',
  description: 'Camion complet, grupaj, express, containere, transport frigorific, agabaritic, ADR, siderurgic, textile, lichide și vrac, în România și în Europa.',
}

const List = ({ slugs }: { slugs: string[] }) => (
  <ul className="index">
    {slugs.map((x) => { const v = service(x); return <li key={x}><a href={href(x)}>{v.name}</a><span>{v.line}</span></li> })}
  </ul>
)

export default function Page() {
  return (
    <>
      <PageHead title="Servicii transport" lead="Alegeți felul în care pleacă marfa sau felul mărfii. Pentru oricare dintre ele cereți ofertă la telefon, pe e-mail sau prin formular." />
      <div className="wrap section goods">
        <Pic photo={photos.volvo} eager className="tall" />
        <div>
          <h2>Cum trimiteți marfa</h2>
          <List slugs={HOW} />
          <h2 className="next">Ce fel de marfă</h2>
          <List slugs={WHAT} />
        </div>
      </div>
      <OfferBand />
    </>
  )
}
