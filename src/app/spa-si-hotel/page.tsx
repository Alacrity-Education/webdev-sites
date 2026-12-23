import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { hotel, massage } from '@content/prices'
import { CallButton, Ext, Gap, Head, Picture, Prices, PriceSource, Reception, Source } from '@/components/Bits'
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
          <Source />
        </div>
        <div className="prose">
          <h2>Trei saune</h2>
          <ul className="plain">
            <li><h3>Sauna uscată</h3><p>Cu lemn și pietre vulcanice încălzite electric. <Ext to="sauna-uscata.pdf">Prezentarea complexului (PDF)</Ext></p></li>
            <li><h3>Sauna umedă</h3><p>Cu abur, lumini colorate și muzică. <Ext to="sauna-umeda.pdf">Prezentarea complexului (PDF)</Ext></p></li>
            <li><h3>Sauna cu sare de Himalaya</h3><p>Cu pereți din cărămidă de sare. <Ext to="sauna-cu-sare.pdf">Prezentarea complexului (PDF)</Ext></p></li>
          </ul>
          <h3>Înainte să intrați</h3>
          <ul>
            <li>Saunele sunt pentru persoane de peste 16 ani și se pornesc la cerere.</li>
            <li>Faceți duș înainte și așezați-vă pe prosop.</li>
            <li>Complexul recomandă circa 10 minute și cel mult 20.</li>
            <li>Regulile spun și cine nu are voie în saună, de exemplu femeile însărcinate și persoanele cu tensiune mică sau mare.</li>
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
            <PriceSource />
          </div>
          <div className="prose" id="jacuzzi">
            <h2>Jacuzzi</h2>
            <Picture photo={photos.pool} />
            <p>Cele două jacuzzi sunt lângă bazin. Nu intrați cu bijuterii sau cu părul lung neprins și nu rămâneți singuri în cadă.</p>
            <p><Ext to="jacuzzi.pdf">Prezentarea și avertismentele complexului (PDF)</Ext></p>
            <p className="note">Lista de tarife nu amintește jacuzzi la intrarea de adult. Întrebați la recepție dacă este inclus.</p>
          </div>
        </div>
      </section>

      <section className="wrap section two" id="hotel">
        <div className="prose">
          <h2>Hotel</h2>
          <p>Hotelul are 11 camere, duble și single, cu minifrigider, televizor și ventilator. Pe site-ul propriu este prezentat drept hotel de trei stele.</p>
          <p>Prezentarea hotelului trece la servicii incluse:</p>
          <ul>
            <li>parcare privată</li>
            <li>bazinul mic (1 m adâncime, 33 °C) și bazinul mare (2 m, 29 °C)</li>
            <li>sauna uscată, sauna umedă și sauna cu sare de Himalaya</li>
            <li>cascada cu hidromasaj și jacuzzi</li>
            <li>ciubărul exterior încălzit, cu apă sărată</li>
          </ul>
          <p>Accesul oaspeților la piscină, saune și jacuzzi este în orele programului de agrement.</p>
          <Source page="servicii-hotel.pdf" />
          <Picture photo={photos.garden} />
        </div>
        <div className="prose">
          <h2>Tarife și rezervări</h2>
          <Prices items={hotel} />
          <p>Rezervările se fac la telefon: <Reception />.</p>
          <PriceSource />
          <p className="note">
            <Ext to="servicii-hotel.pdf">Prezentarea hotelului (PDF)</Ext> are tarife mai vechi: 245 de lei camera cu spa și 195 fără. Lista mai nouă
            de pe prima pagină nu spune dacă suma este pe cameră.
          </p>
          <Gap>Fotografii ale camerelor, orele de sosire și plecare și micul dejun.</Gap>
        </div>
      </section>
    </>
  )
}
