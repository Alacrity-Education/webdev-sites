import React from 'react'
import { Missing, PageHead, Row, Tel } from '@/components/Bits'
import { makes } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Servicii auto | Roll Serv',
  'Reparații și întreținere, tinichigerie, vopsitorie, ITP și tractări auto la Roll Serv, Gura Câlnăului, județul Buzău. Telefon 0238 710 848.',
)

export default function Services() {
  return (
    <>
      <PageHead title="Servicii">
        <p>
          Pentru o programare sau o ofertă de reparație, sunați la <Tel />.
        </p>
      </PageHead>
      <div className="wrap rows">
        <Row id="reparatii" title="Reparații și întreținere">
          <ul className="dots two">
            <li>reparații mecanice și electrice auto</li>
            <li>diagnoză</li>
            <li>măsurători</li>
            <li>întreținere auto</li>
            <li>geometrie direcție</li>
            <li>recuperare freon și încărcare aer condiționat</li>
            <li>piese de schimb</li>
          </ul>
          <p>Avem experiență și specializare pentru {makes}.</p>
          <p>Lucrăm și la camioane și semiremorci.</p>
          <p>Reparațiile și piesele de schimb au garanție conform legislației în vigoare.</p>
          <p>
            <a className="more" href="/jurnal#distributie-bmw">
              Din jurnal: înlocuirea distribuției la BMW X3
            </a>
          </p>
        </Row>
        <Row id="tinichigerie" title="Tinichigerie">
          <ul className="dots">
            <li>reparații de tinichigerie pentru turisme</li>
            <li>redresări de șasie</li>
          </ul>
        </Row>
        <Row id="vopsitorie" title="Vopsitorie">
          <p>Oferim servicii profesionale de vopsitorie auto.</p>
          <p>
            Recondiționăm elemente auto prin vopsire normală sau prin hidrotransfer, cu modele precum carbon, metal, lemn sau
            camuflaj.
          </p>
          <p>
            <a className="more" href="/jurnal#hidrotransfer">
              Cum folosim hidrotransferul
            </a>
          </p>
        </Row>
        <Row id="itp" title="ITP">
          <p>
            Linia de inspecție tehnică periodică este acreditată RAR. Verificăm autoturisme, autoutilitare, camioane,
            semiremorci, remorci și tractoare.
          </p>
          <p>
            <a className="more" href="/itp">
              Ce verificăm și ce acte aduceți
            </a>
          </p>
        </Row>
        <Row id="tractari" title="Tractări auto">
          <p>
            Intervenim în cel mai scurt timp posibil. Sunați la <Tel /> și spuneți unde este mașina.
          </p>
          <Missing>zona în care intervine tractarea, programul și tarifele.</Missing>
        </Row>
      </div>
    </>
  )
}
