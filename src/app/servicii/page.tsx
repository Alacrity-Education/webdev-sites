import type { Metadata } from 'next'

import { Cross, Gap, PageHead, Request } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Servicii',
  description: 'Transport intern și internațional de mărfuri generale și casă de expediții. Cum cereți o ofertă de la SOSAN, Baia Mare.',
}

export default function Services() {
  return (
    <>
      <PageHead title="Servicii" lead="Transport intern și internațional. Casă de expediții." />
      <div className="crosses">
        <Cross title="Transport intern și internațional" id="transport">
          <p>Transportul de mărfuri generale, în țară și în străinătate, este principalul nostru obiect de activitate.</p>
          <Gap>vehiculele și capacitatea lor, țările și rutele deservite, mărfurile acceptate.</Gap>
        </Cross>
        <Cross title="Casă de expediții" id="expeditii">
          <p>SOSAN este atât firmă de transport, cât și casă de expediții.</p>
          <Gap>ce cuprinde serviciul de expediții.</Gap>
        </Cross>
        <Cross title="Cum cereți o ofertă" id="oferta"><Request /></Cross>
      </div>
    </>
  )
}
