import type { Metadata } from 'next'

import { REQUEST } from '@content/company'
import { Buttons, Gap, Mail, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Detalii despre transport',
  description: 'Transport de marfă intern și internațional cu Transdadu, Cluj-Napoca: ce să ne spuneți când cereți o ofertă. Telefon / fax: 0264 598 879.',
}

export default function Details() {
  return (
    <>
      <PageHead title="Detalii despre transport" lead="Transportăm marfă în țară și în străinătate." />
      <section className="wrap part" id="oferta">
        <h2>Cum cereți o ofertă</h2>
        <div>
          <p>Sunați sau scrieți-ne. Vă putem răspunde mai ușor dacă ne spuneți:</p>
          <dl className="ask">{REQUEST.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          <Buttons />
          <p className="small">Butonul de e-mail deschide un mesaj către <Mail /> cu lista de mai sus, gata de completat.</p>
        </div>
      </section>
      <section className="wrap part">
        <h2>Vehicule, rute și mărfuri</h2>
        <div>
          <p>Pentru vehiculul potrivit, ruta și tipul de marfă, vă rugăm să ne sunați.</p>
          <Gap items={['vehiculele folosite și capacitatea lor', 'țările și rutele', 'tipurile de marfă transportate', 'fotografii cu vehiculele firmei']} />
        </div>
      </section>
    </>
  )
}
