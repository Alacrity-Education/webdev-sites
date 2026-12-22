import type { Metadata } from 'next'

import { OFFICE } from '@content/company'
import { photos } from '@content/photos'
import { CallButton, Gap, Head, Mail, OfficePhones, Picture, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Transport mărfuri cu bene și prelate',
  description: 'Transport de marfă cu Ali Trans Com, Călărași: 13 camioane MAN și 15 remorci, din care 6 bene și 9 prelate, urmărite prin GPS.',
}

export default function Page() {
  return (
    <>
      <Head
        title="Transport mărfuri"
        lead="Camioane MAN cu bene și prelate, urmărite prin GPS."
        photo={photos.truckGreen}
      >
        <p className="buttons"><CallButton n={OFFICE[0]}>Sună la sediu</CallButton></p>
      </Head>
      <div className="wrap section two">
        <section>
          <h2>Mașinile</h2>
          <dl className="prices">
            <div><dt>Camioane MAN</dt><dd>13</dd></div>
            <div><dt>Remorci cu benă</dt><dd>6</dd></div>
            <div><dt>Remorci cu prelată</dt><dd>9</dd></div>
          </dl>
          <Source page="transport_marfuri.html">Camioanele și remorcile au reviziile făcute la zi, scrie compania.</Source>
        </section>
        <section className="prose">
          <h2>Cerere de ofertă</h2>
          <p>Sunați la <OfficePhones /> sau scrieți la <Mail />.</p>
          <Gap>Tarifele, zonele de transport și un telefon separat pentru marfă nu sunt publicate pe site-ul oficial. Numerele de mai sus sunt ale sediului central.</Gap>
        </section>
      </div>
      <div className="wrap shots section-tail">
        <Picture photo={photos.truckYellow} />
        <Picture photo={photos.truckWhite} />
        <Picture photo={photos.truckGreenTwo} />
      </div>
    </>
  )
}
