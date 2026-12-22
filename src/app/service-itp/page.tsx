import type { Metadata } from 'next'

import { MAIL, MAP, PHONE, official } from '@content/company'
import { photos } from '@content/photos'
import { CallButton, Mail, PageHead, Picture, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Autogări, stație ITP și service auto', description: 'Autogările din Horezu și Râmnicu Vâlcea, stația ITP din Horezu cu program, acte și prețuri publicate, și service-ul auto.' }

export default function Page() {
  return (
    <>
      <PageHead title="Autogări, ITP și service" lead="Stația ITP și service-ul auto sunt în Horezu, str. General Magheru nr. 9, la autogară." />
      <div className="wrap"><p className="jump"><a href="#itp">Stație ITP</a><a href="#service">Service auto</a><a href="#autogari">Autogări</a></p></div>
      <section className="wrap section two" id="itp">
        <div>
          <h2>Stație ITP</h2>
          <dl className="facts">
            <div><dt>Luni–vineri</dt><dd>08:00–20:00</dd></div>
            <div><dt>Sâmbătă</dt><dd>08:00–14:00</dd></div>
            <div><dt>Preț</dt><dd>între 70 și 200 lei cu TVA, după categoria vehiculului</dd></div>
            <div><dt>Programare</dt><dd>nu este necesară</dd></div>
            <div><dt>E-mail</dt><dd><Mail to={MAIL.service} /></dd></div>
          </dl>
          <p>Programul și prețurile sunt de pe o pagină nedatată. Sunați înainte de a veni.</p>
          <p className="buttons"><CallButton /> <a className="btn btn-line" href={MAP}>Vezi harta</a></p>
        </div>
        <div>
          <h3>Acte necesare</h3>
          <ul>
            <li>cartea de identitate a vehiculului (CIV); la leasing, o copie ștampilată „conform cu originalul”;</li>
            <li>certificatul de înmatriculare (talonul);</li>
            <li>asigurarea obligatorie, valabilă la data inspecției.</li>
          </ul>
          <h3>Vehicule verificate</h3>
          <p>Turisme, camioane, semiremorci, autocare, microbuze și tractoare rutiere. Stația este autorizată de Registrul Auto Român (RAR).</p>
          <h3>Dacă vehiculul este respins</h3>
          <p>Potrivit companiei, aveți 30 de zile să reveniți la aceeași stație, după reparații, pentru verificarea sistemelor reparate, fără programare.</p>
        </div>
      </section>
      <section className="band" id="service">
        <div className="wrap section prose">
          <h2>Service auto</h2>
          <p>Reparații pentru Audi, Ford, Mercedes, Setra, Volkswagen și alte mărci: turisme, microbuze și autoutilitare. La aceeași adresă, un partener agreat de RAR verifică tahografe.</p>
          <div className="gap"><strong>De completat de companie.</strong> Programul și tarifele service-ului nu sunt publicate. Sunați la <Tel n={PHONE} />.</div>
        </div>
      </section>
      <section className="wrap section hire" id="autogari">
        <div>
          <h2>Autogări</h2>
          <h3>Horezu</h3>
          <p>Autogara SC TRANSMONTANA SA, str. General Magheru nr. 9. Are 6000 de metri pătrați și parcare păzită, și pe timp de noapte.</p>
          <h3>Râmnicu Vâlcea</h3>
          <p>Autogara SC OBADĂ TRANS SRL, str. Crișan nr. 5, Complex M, lângă Kaufland, la 100 de metri de gară.</p>
          <p><a href="/trasee">Trasee și destinații</a></p>
          <Source url={official.service} />
        </div>
        <div className="shots"><Picture photo={photos.station} /></div>
      </section>
    </>
  )
}
