import type { Metadata } from 'next'

import { REQUEST } from '@content/company'
import { Call, Hours, Mail, PageHead, Write } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Cerere de ofertă și comandă',
  description: 'Cereți o ofertă de transport sau faceți o comandă la Doral Steel: telefon +40 799 865 737, e-mail office@doralsteel.ro.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Cerere de ofertă" lead="Pentru o ofertă sau o comandă, sunați-ne sau scrieți-ne." />
      <div className="wrap section-tail">
        <p className="buttons"><Write /><Call /></p>
        <section className="split entry offer-list">
          <h2>Ce să ne spuneți</h2>
          <div className="prose">
            <ul>{REQUEST.map((r) => <li key={r}>{r}</li>)}</ul>
            <p>Butonul de e-mail deschide un mesaj cu aceste rânduri, gata de completat. Puteți scrie și direct la <Mail />.</p>
          </div>
        </section>
        <section className="split entry">
          <h2>Program</h2>
          <div className="prose"><p><Hours /></p></div>
        </section>
      </div>
    </>
  )
}
