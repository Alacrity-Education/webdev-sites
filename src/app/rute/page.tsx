import type { Metadata } from 'next'

import { OfferBand, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Rute',
  description: 'Transport rutier către orice destinație europeană și pe rute interne, în România. Doral Steel, Bistrița.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Rute" lead="Suntem specializați în transporturi rutiere și putem oferi soluții viabile către orice destinație europeană." />
      <div className="wrap section-tail">
        <section className="split entry">
          <h2>În Europa</h2>
          <div className="prose">
            <p>Chiar dacă doriți o livrare către o destinație mai puțin comercială, cu siguranță vom găsi o soluție.</p>
            <p>Atât timp cât există șosele către punctul de livrare, vom găsi mijloacele să transportăm mărfurile pe care ni le încredințați în cele mai bune condiții de siguranță.</p>
          </div>
        </section>
        <section className="split entry">
          <h2>În România</h2>
          <div className="prose">
            <p>Bineînțeles, acoperim și rutele interne, așa că suntem bucuroși să transportăm mărfurile către destinații din România.</p>
          </div>
        </section>
      </div>
      <OfferBand />
    </>
  )
}
