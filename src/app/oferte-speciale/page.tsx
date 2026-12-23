import { CallBand, Cards, PageHead, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { OFFERS } from '@content/products'
import { OFFICIAL } from '@content/site'

export const metadata = meta('Oferte speciale', `${OFFERS.length} modele sunt trecute la oferte speciale. Întrebați dacă oferta mai este valabilă: 0742 578 187 sau 0744 520 398.`, '/oferte-speciale')

export default function Page() {
  return (
    <>
      <PageHead title="Oferte speciale" lead={`${OFFERS.length} modele sunt trecute la oferte speciale. Întrebați dacă oferta mai este valabilă.`} />
      <div className="wrap section"><Cards slugs={OFFERS} /></div>
      <CallBand />
      <Source href={`${OFFICIAL}/oferte-speciale/`} />
    </>
  )
}
