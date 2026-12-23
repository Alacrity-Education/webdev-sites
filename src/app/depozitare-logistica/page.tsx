import type { Metadata } from 'next'

import { MOBILE } from '@content/company'
import { photos } from '@content/photos'
import { Call, Gap, OfferBand, PageHead, Pic, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Depozitare, logistică și transbordare',
  description: 'Depozitare de mărfuri generale și ADR la Timișoara și în țară, picking, ambalare, stocuri și transbordare non-stop pe Calea Șagului. Telefon 0766 060 384.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Depozitare și logistică" lead="Primim, păstrăm și livrăm marfa dvs., la Timișoara pe Calea Șagului sau, prin parteneri, aproape oriunde în România." />
      <div className="wrap section detail">
        <div className="prose">
          <section className="block">
            <h2>Ce depozităm</h2>
            <ul>
              <li>mărfuri generale și mărfuri ADR</li>
              <li>produse alimentare de origine animală și non-animală, cu autorizație sanitar-veterinară; cereți documentul în vigoare</li>
              <li>europaleți de 120 × 80 cm, înalți de 180–200 cm și grei de cel mult 1.000 kg</li>
              <li>paleți cu dimensiuni atipice</li>
            </ul>
            <p>Marfa stă pe rafturi sau pe suprafețe libere, pentru scurt timp sau pe durată lungă.</p>
          </section>
          <section className="block">
            <h2>Ce facem cu marfa</h2>
            <ul>
              <li>recepție calitativă și cantitativă, cântărire</li>
              <li>picking conform comenzilor</li>
              <li>ambalare, etichetare, înfoliere, paletare și consolidare</li>
              <li>documente de însoțire emise în numele dvs.</li>
              <li>administrarea stocurilor, cu rapoarte de intrări, ieșiri și paleți depozitați</li>
              <li>urmărirea expedițiilor</li>
              <li>livrare a doua zi pentru comenzile primite până la ora 15</li>
            </ul>
          </section>
          <section className="block">
            <h2>Depozitul din Timișoara</h2>
            <p>Are acces pentru camioane de mare tonaj, pază, supraveghere video, cântar, rafturi și motostivuitorist autorizat ISCIR.</p>
            <Gap>suprafața depozitului și programul de lucru.</Gap>
          </section>
          <section className="block" id="transbordare">
            <h2>Transbordare non⁠-⁠stop</h2>
            <p>Mutăm marfa dintr⁠-⁠un camion în altul la sediul nostru de pe Calea Șagului, pe partea dreaptă după Metro. Sunați înainte la <Tel n={MOBILE} />, la orice oră.</p>
            <dl className="facts">
              <div><dt>Motostivuitor</dt><dd>până la 3.500 kg (2018)</dd></div>
              <div><dt>Pod rulant</dt><dd>până la 5.000 kg (2018)</dd></div>
              <div><dt>Tarif</dt><dd>standard în timpul zilei, mai mare în afara programului</dd></div>
            </dl>
            <p>Venim cu motostivuitorul și la dvs., pe platformă, de exemplu când un camion accidentat trebuie descărcat. Motostivuitorul se poate și închiria.</p>
            <p>Facem și cross docking: marfa trece dintr⁠-⁠un camion în altul fără depozitare.</p>
          </section>
        </div>
        <aside>
          <Pic photo={photos.racks} eager className="tall" />
          <div className="ask">
            <h2>Aveți un camion de descărcat acum?</h2>
            <p>Linia de transbordare răspunde non⁠-⁠stop.</p>
            <p className="buttons"><Call /></p>
          </div>
        </aside>
      </div>
      <OfferBand title="Căutați spațiu de depozitare?">Spuneți⁠-⁠ne ce marfă aveți, câți paleți și pentru cât timp.</OfferBand>
    </>
  )
}
