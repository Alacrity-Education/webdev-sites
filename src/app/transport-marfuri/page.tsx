import type { Metadata } from 'next'

import { OFFICE } from '@content/company'
import { photos } from '@content/photos'
import { CallButton, Gap, Head, Mail, Note, OfficePhones, Picture, Published } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Transport mărfuri cu bene și prelate',
  description: 'Transport de marfă cu Ali Trans Com, Călărași: camioane MAN cu bene și prelate, urmărite prin GPS.',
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
          <h2>Mașinile, la <Published /></h2>
          <dl className="prices">
            <div><dt>Camioane MAN</dt><dd>13</dd></div>
            <div><dt>Remorci cu benă</dt><dd>6</dd></div>
            <div><dt>Remorci cu prelată</dt><dd>9</dd></div>
          </dl>
          <Note>Întrebați la telefon ce mașini sunt disponibile acum.</Note>
        </section>
        <section className="prose">
          <h2>Cerere de ofertă</h2>
          <p>Sunați la <OfficePhones /> sau scrieți la <Mail />.</p>
          <Gap>Tarifele, zonele de transport și un telefon separat pentru marfă. Numerele de mai sus sunt ale sediului central.</Gap>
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
