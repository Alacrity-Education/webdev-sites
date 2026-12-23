import type { Metadata } from 'next'

import { crane, crate, excavator } from '@content/photos'
import { Gap, OfferBand, PageHead, Pic } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Flota',
  description: 'Camioane și trailere Doral Steel, în imagini: ladă din lemn, macara mobilă și excavator pe trailer.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Flota" lead="Camioane cu trailer pentru utilaje grele și încărcături agabaritice." />
      <div className="wrap section-tail">
        <div className="gallery">
          {[crate, crane, excavator].map((p) => <Pic key={p.src} photo={p} sizes="(max-width: 1320px) 100vw, 1280px" />)}
        </div>
        <Gap>lista camioanelor și a trailerelor, cu dimensiunile și sarcina maximă ale fiecăruia. Până atunci, sunați ca să aflați ce vehicul se potrivește încărcăturii.</Gap>
      </div>
      <OfferBand />
    </>
  )
}
