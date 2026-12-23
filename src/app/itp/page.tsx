import React from 'react'
import { Address, MapLink, Missing, PageHead, Row, Tel } from '@/components/Bits'
import { InspectionLane } from '@/components/Vehicles'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Stație ITP la Gura Câlnăului | Roll Serv',
  'Inspecție tehnică periodică pentru autoturisme, autoutilitare, camioane, semiremorci, remorci și tractoare. Actele necesare și telefonul stației Roll Serv.',
)

export default function Itp() {
  return (
    <>
      <PageHead title="ITP">
        <p>Stație ITP și verificări. Linia de inspecție tehnică periodică este acreditată RAR. Cereți autorizațiile în vigoare.</p>
      </PageHead>
      <section className="wrap block flow">
        <h2>Vehicule pe care le verificăm</h2>
        <InspectionLane />
      </section>
      <div className="wrap rows">
        <Row title="Acte necesare">
          <ul className="dots">
            <li>cartea de identitate a vehiculului (CIV), în original sau în copie conformă cu originalul, eliberată de leasing sau de bancă</li>
            <li>certificatul de înmatriculare, în original</li>
            <li>buletinul sau cartea de identitate a persoanei care vine cu vehiculul</li>
          </ul>
          <p>Confirmați lista la telefon înainte să veniți.</p>
        </Row>
        <Row title="Alte verificări">
          <ul className="dots">
            <li>eficiența sistemului de frânare</li>
            <li>farurile</li>
            <li>noxele</li>
          </ul>
        </Row>
        <Row title="Programare la ITP">
          <p>
            Sunați la <Tel /> pentru programare și pentru orele stației ITP.
          </p>
          <Address />
          <p>
            <MapLink />
          </p>
          <Missing>numărul și data autorizațiilor RAR, tarifele ITP pentru fiecare tip de vehicul.</Missing>
        </Row>
      </div>
    </>
  )
}
