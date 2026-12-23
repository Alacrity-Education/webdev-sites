import type { Metadata } from 'next'

import { MOBILE, OFFER_FORM, OFFER_MAIL, OFFICE } from '@content/company'
import { Mail, nb, PageHead, Tel, telHref } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Cere ofertă de transport',
  description: 'Cum cereți o ofertă de transport de la Paul Trans: formular, e-mail sau telefon, și ce date să aveți pregătite.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Cere ofertă de transport" lead="Alegeți cum vă este mai ușor. Datele de care avem nevoie sunt aceleași." />
      <div className="wrap section">
        <div className="ways">
          <section>
            <h2>Prin formular</h2>
            <p>Completați câmpurile și codul de verificare pe paul-trans.ro.</p>
            <p className="buttons"><a className="btn" href={OFFER_FORM}>Deschide formularul ↗</a></p>
          </section>
          <section>
            <h2>Pe e-mail</h2>
            <p>Deschideți un mesaj cu lista de completat, către <Mail />.</p>
            <p className="buttons"><a className="btn btn-line" href={OFFER_MAIL}>Scrie un e-mail</a></p>
          </section>
          <section>
            <h2>La telefon</h2>
            <p>Mobil, 24 de ore din 24, sau la birou, la <Tel n={OFFICE} />.</p>
            <p className="buttons"><a className="btn btn-line" href={telHref(MOBILE)}>Sunați la {nb(MOBILE)}</a></p>
          </section>
        </div>
      </div>
      <section className="band">
        <div className="wrap section two">
          <div className="prose">
            <h2>Ce date să pregătiți</h2>
            <dl className="facts">
              <div><dt>Plecare</dt><dd>locul și data</dd></div>
              <div><dt>Sosire</dt><dd>locul și data</dd></div>
              <div><dt>Marfă</dt><dd>ce este, cantitatea și volumul</dd></div>
              <div><dt>Dvs.</dt><dd>nume, firmă, e-mail și telefon</dd></div>
            </dl>
          </div>
          <div className="prose">
            <h2>Pentru marfă specială</h2>
            <ul>
              <li><a href="/servicii-transport/agabaritic">Agabaritic</a>: lungimea, lățimea, înălțimea și greutatea</li>
              <li><a href="/servicii-transport/marfuri-periculoase-adr">Mărfuri periculoase</a>: clasa ADR</li>
              <li><a href="/servicii-transport/frigorific">Frigorific</a>: temperatura cerută</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
