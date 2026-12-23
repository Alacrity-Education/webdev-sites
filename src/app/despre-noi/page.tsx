import type { Metadata } from 'next'

import { FOUNDED } from '@content/company'
import { Address, CallButton, Cross, Gap, MailButton, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'SOSAN S.R.L. este o societate de transport cu capital privat din Baia Mare, înființată în anul 2006.',
}

export default function About() {
  return (
    <>
      <PageHead title="Despre noi" lead={`O societate de transport cu capital privat, înființată în anul ${FOUNDED}.`} />
      <div className="crosses">
        <Cross title="Firma">
          <p>SOSAN S.R.L. este atât o casă de expediții, cât și o firmă de transport. Principalul obiect de activitate este transportul intern și internațional de mărfuri generale.</p>
          <Gap>datele de înregistrare, licențele și fotografii cu mașinile firmei.</Gap>
        </Cross>
        <Cross title="Ce ne propunem">
          <p>Vrem să atragem clienți noi pe lângă cei existenți, oferind servicii de calitate, seriozitate, profesionalism și prețuri competitive.</p>
          <p>Vă invităm să ne contactați, ca să vă convingeți.</p>
          <p className="buttons"><CallButton /><MailButton /></p>
        </Cross>
        <Cross title="Unde suntem"><Address /></Cross>
      </div>
    </>
  )
}
