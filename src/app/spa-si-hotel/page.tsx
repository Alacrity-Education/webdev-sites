import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { hotel, massage } from '@content/prices'
import { CallButton, Dated, Ext, Gap, Head, Picture, Prices, Reception } from '@/components/Bits'
import { Week, WeekNotes } from '@/components/Program'

export const metadata: Metadata = {
  title: 'Saune, jacuzzi, masaj și hotel',
  description: 'Saună uscată, umedă și cu sare de Himalaya, jacuzzi, masaj și hotel cu 11 camere la Complexul Delmadi din Piatra Neamț: program, reguli și tarife.',
}

export default function Page() {
  return (
    <>
      <Head title="Saune, jacuzzi, masaj și hotel" lead="Trei saune și cascada cu hidromasaj sunt incluse în intrarea de adult. Masajul se plătește separat." photo={photos.steam}>
        <p className="buttons"><CallButton /> <a className="btn btn-line" href="#hotel">Hotel</a></p>
      </Head>

      <section className="wrap section two" id="saune">
        <div>
          <h2>Programul saunelor și al bazinului</h2>
          <Week />
          <WeekNotes />
          <Dated what="Program" />
        </div>
        <div className="prose">
          <h2>Trei saune</h2>
          <ul className="plain">
            <li><h3>Sauna uscată</h3><p>Cu lemn și pietre vulcanice încălzite electric. <Ext to="sauna-uscata.pdf">Prezentare (PDF)</Ext></p></li>
            <li><h3>Sauna umedă</h3><p>Cu abur, lumini colorate și muzică. <Ext to="sauna-umeda.pdf">Prezentare (PDF)</Ext></p></li>
            <li><h3>Sauna cu sare de Himalaya</h3><p>Cu pereți din cărămidă de sare. <Ext to="sauna-cu-sare.pdf">Prezentare (PDF)</Ext></p></li>
          </ul>
          <h3>Înainte să intrați</h3>
          <ul>
            <li>Saunele sunt pentru persoane de peste 16 ani și se pornesc la cerere.</li>
            <li>Faceți duș înainte și așezați-vă pe prosop.</li>
            <li>Stați circa 10 minute, cel mult 20.</li>
            <li>Nu au voie în saună, de exemplu, femeile însărcinate și persoanele cu tensiune mică sau mare.</li>
          </ul>
          <p><Ext to="reguli-de-folosire-saune.pdf">Toate regulile saunelor (PDF)</Ext></p>
        </div>
      </section>

      <section className="band">
        <div className="wrap section two">
          <div id="masaj">
            <h2>Masaj</h2>
            <p className="note">Tarif pentru o ședință.</p>
            <Prices items={massage} />
            <Dated what="Tarife" />
          </div>
          <div className="prose" id="jacuzzi">
            <h2>Jacuzzi</h2>
            <Picture photo={photos.pool} />
            <p>Cele două jacuzzi sunt lângă bazin. Nu intrați cu bijuterii sau cu părul lung neprins și nu rămâneți singuri în cadă.</p>
            <p><Ext to="jacuzzi.pdf">Prezentare și avertismente (PDF)</Ext></p>
            <p className="note">Întrebați la recepție dacă jacuzzi este inclus în intrarea de adult.</p>
          </div>
        </div>
      </section>

      <section className="wrap section two" id="hotel">
        <div className="prose">
          <h2>Hotel</h2>
          <p>Hotel *** cu 11 camere, duble și single, cu minifrigider, televizor și ventilator.</p>
          <p>Servicii incluse, după lista din mai 2024:</p>
          <ul>
            <li>parcare privată</li>
            <li>bazinul mic (1 m adâncime, 33 °C) și bazinul mare (2 m, 29 °C)</li>
            <li>sauna uscată, sauna umedă și sauna cu sare de Himalaya</li>
            <li>cascada cu hidromasaj și jacuzzi</li>
            <li>ciubărul exterior încălzit, cu apă sărată</li>
          </ul>
          <p>Accesul oaspeților la piscină, saune și jacuzzi este în orele programului de agrement.</p>
          <Picture photo={photos.garden} />
        </div>
        <div className="prose">
          <h2>Tarife și rezervări</h2>
          <Prices items={hotel} />
          <p>Întrebați la recepție ce include fiecare tarif și dacă suma este pe cameră.</p>
          <p>Rezervările se fac la telefon: <Reception />.</p>
          <Dated what="Tarife" />
          <Gap>Fotografii ale camerelor, orele de sosire și plecare și micul dejun.</Gap>
        </div>
      </section>
    </>
  )
}
