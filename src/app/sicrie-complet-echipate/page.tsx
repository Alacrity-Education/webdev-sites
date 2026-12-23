import { CallBand, Cards, PageHead, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { COFFINS } from '@content/products'
import { OFFICIAL } from '@content/site'

export const metadata = meta('Sicrie complet echipate', `${COFFINS.length} modele de sicrie complet echipate Riana, cu fotografii și cu datele publicate de firmă. Prețuri și comenzi la telefon: 0742 578 187.`, '/sicrie-complet-echipate')

export default function Page() {
  return (
    <>
      <PageHead title="Sicrie complet echipate" lead={`${COFFINS.length} modele. Deschideți un model pentru fotografii mari, lemnul și culorile publicate de firmă.`} />
      <div className="wrap section"><Cards slugs={COFFINS.map((p) => p.slug)} /></div>
      <CallBand />
      <Source href={`${OFFICIAL}/sicrie-complet-echipate/`} />
    </>
  )
}
