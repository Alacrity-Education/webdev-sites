import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { OfferBand, PageHead, Pic } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Distribuție marfă',
  description: 'Distribuție de marfă paletată în România: preluări zilnice, livrare în 24 sau 48 de ore, mărfuri ADR și HACCP, consolidarea fluxurilor.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Distribuție de marfă paletată în România" lead="Preluăm marfa în fiecare zi și o livrăm în 24 sau 48 de ore. În anumite zone, livrarea durează 72 de ore." />
      <div className="wrap section detail">
        <div className="prose">
          <section className="block">
            <h2>Cum lucrăm</h2>
            <ul>
              <li>preluări zilnice</li>
              <li>rețea de distribuție extinsă</li>
              <li>manipulanți cu experiență și echipamente moderne</li>
              <li>comunicare directă</li>
            </ul>
          </section>
          <section className="block">
            <h2>Ce distribuim</h2>
            <ul>
              <li>marfă paletată</li>
              <li>mărfuri periculoase (ADR)</li>
              <li>produse care cer condiții HACCP</li>
            </ul>
          </section>
          <section className="block">
            <h2>Vendor Hub</h2>
            <p>Strângem într⁠-⁠un singur loc fluxurile de intrare și de ieșire, apoi le livrăm împreună.</p>
          </section>
          <section className="block">
            <h2>Din depozit, la cerere</h2>
            <p>Marfa ținută în <a href="/depozitare-logistica">depozit</a> poate pleca direct la clienții dvs. O comandă primită până la ora 15 se livrează a doua zi.</p>
          </section>
        </div>
        <aside><Pic photo={photos.pallets} eager className="tall" /></aside>
      </div>
      <OfferBand title="Aveți marfă de distribuit?">Spuneți⁠-⁠ne de unde o luăm, unde ajunge și câți paleți sunt. Confirmăm termenul pentru zona dvs.</OfferBand>
    </>
  )
}
