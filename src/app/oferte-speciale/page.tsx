import { CallBand, Cards, PageHead, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { OFFERS } from '@content/products'
import { OFFICIAL } from '@content/site'

export const metadata = meta('Oferte speciale', `${OFFERS.length} modele de sicrie trecute de Riana la oferte speciale. Prețul de azi se află la telefon: 0742 578 187 sau 0744 520 398.`, '/oferte-speciale')

export default function Page() {
  return (
    <>
      <PageHead title="Oferte speciale" lead={`${OFFERS.length} modele de sicrie. Prețul de ofertă și termenul nu sunt publicate: întrebați la telefon ce ofertă este valabilă azi.`} />
      <div className="wrap section"><Cards slugs={OFFERS} /></div>
      <CallBand />
      <Source href={`${OFFICIAL}/oferte-speciale/`} />
    </>
  )
}
