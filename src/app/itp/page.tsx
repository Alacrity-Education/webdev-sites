import type { Metadata } from 'next'

import { ITP, ITP_EMAIL } from '@content/company'
import { photos } from '@content/photos'
import { CallButton, Gap, Head, Mail, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'ITP: programări, prețuri, program',
  description: 'Stația ITP Ali Trans Com din Călărași, autorizată RAR: programări la telefon, prețuri, documente necesare și program.',
}

export default function Page() {
  return (
    <>
      <Head
        className="head-small"
        title="Inspecție tehnică periodică"
        lead="Stația este autorizată RAR. Inspecția durează, în medie, 30 de minute."
        photo={photos.itp}
      >
        <p className="buttons"><CallButton n={ITP}>Programări</CallButton></p>
      </Head>
      <div className="wrap section two">
        <section>
          <h2>Prețuri</h2>
          <dl className="prices">
            <div><dt>Autoturisme</dt><dd>90 lei</dd></div>
            <div><dt>Auto marfă și persoane, <span className="nowrap">sub 3,5 t</span></dt><dd>140 lei</dd></div>
            <div><dt>Remorci sub 3,5 tone</dt><dd>50 – 70 lei</dd></div>
          </dl>
          <Source page="itp.html">Întrebați prețul actual la <Tel n={ITP} />.</Source>
        </section>
        <section>
          <h2>Programul stației</h2>
          <dl className="prices">
            <div><dt>Luni – vineri</dt><dd>08:00 – 16:00</dd></div>
            <div><dt>Sâmbătă</dt><dd>08:00 – 11:30</dd></div>
          </dl>
          <Source page="itp.html">Verificați programul când vă programați, la <Tel n={ITP} /> sau <Mail to={ITP_EMAIL} />.</Source>
        </section>
      </div>
      <div className="band">
        <div className="wrap section two">
          <section className="prose">
            <h2>Documente necesare</h2>
            <ul>
              <li>cartea de identitate a vehiculului (CIV)</li>
              <li>certificatul de înmatriculare</li>
              <li>polița RCA</li>
              <li>buletinul sau cartea de identitate</li>
              <li>taxa de verificare</li>
            </ul>
          </section>
          <section className="prose">
            <h2>Ce vehicule nu se verifică aici</h2>
            <ul>
              <li>autovehiculele dotate cu GPL</li>
              <li>vehiculele mai înalte de 3,5&nbsp;m</li>
              <li>semiremorcile fabricate după anul 2001</li>
            </ul>
            <p>Stația face ITP pentru toate celelalte tipuri de vehicule.</p>
          </section>
        </div>
      </div>
      <div className="wrap section">
        <Gap>Site-ul oficial nu dă o adresă separată pentru stația ITP. Întrebați la programare unde veniți cu mașina.</Gap>
      </div>
    </>
  )
}
