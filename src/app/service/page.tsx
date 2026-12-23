import type { Metadata } from 'next'

import { depts } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Reach, Shots } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Service auto, vopsitorie și ITP',
  description: 'Service Labirint Com, Frătăuții Vechi: mecanică pentru mașini mici și camioane, piese auto, tinichigerie și vopsitorie, stație ITP.',
}

export default function Page() {
  return (
    <>
      <Head title="Service, vopsitorie și ITP" lead="Reparăm mașini mici și camioane, inclusiv camioanele noastre. Sunați înainte de a veni, pentru program și programare.">
        <p className="jump"><a href="#vopsitorie">Vopsitorie</a><a href="#mecanica">Mecanică</a><a href="#itp">ITP</a></p>
      </Head>

      <section className="wrap section" id="vopsitorie">
        <div className="with-reach">
          <div className="prose">
            <h2>Vopsitorie</h2>
            <p>Hala secției de reparații de caroserii a fost construită în 2002 și are loc atât pentru mașini mici, cât și pentru camioane.</p>
            <p>Cabina de vopsit are 12 m lungime și 4 m înălțime, cu încălzire și ventilație Blowtherm. Aici se pot vopsi autoturisme mari și capuri tractor.</p>
            <h3>Etapele lucrării</h3>
            <ul><li>tinichigerie</li><li>pregătirea pentru vopsit</li><li>protecție anticorozivă</li><li>vopsire în cabină</li><li>montare</li></ul>
            <p>Materialele sunt de producție germană. Avem două standuri de mixare a vopselelor: Lesonal, pe bază de apă, și MIPA, pe bază de solvenți.</p>
          </div>
          <Reach dept={depts.paint} />
        </div>
        <Shots items={[{ photo: photos.mixing }, { photo: photos.masked }, { photo: photos.van }]} />
      </section>

      <section className="tint" id="mecanica">
        <div className="wrap section">
          <div className="with-reach">
            <div className="prose">
              <h2>Mecanică</h2>
              <p>Lucrăm în două hale dotate special: una pentru mașini până la 3,5 t și una pentru mașini de peste 3,5 t.</p>
              <h3>Ce reparăm</h3>
              <ul><li>sistemul de frânare</li><li>sisteme pneumatice și hidraulice</li><li>sisteme electrice și electronice</li><li>direcție</li><li>motoare</li><li>cutii de viteze și transmisie</li><li>aer condiționat: încărcare cu freon</li></ul>
              <Gap>ce piese auto se vând și pentru ce mărci. Până atunci, întrebați la telefonul de piese și service.</Gap>
            </div>
            <Reach dept={depts.service} />
          </div>
          <Shots items={[{ photo: photos.trucksInHall }, { photo: photos.mechanic }, { photo: photos.carOnLift }, { photo: photos.wheel }]} />
        </div>
      </section>

      <section className="wrap section" id="itp">
        <div className="with-reach">
          <div className="prose">
            <h2>ITP</h2>
            <p>Inspecția tehnică periodică se face într-⁠o hală construită special, dotată și verificată metrologic de Registrul Auto Român.</p>
            <p>Facem ITP la toate tipurile de mașini, <strong>mai puțin la cele cu GPL</strong>. Nu facem ITP la motorete și motociclete.</p>
            <p>Sunați înainte, ca să aflați programul, prețul, actele necesare și ce vehicule sunt primite.</p>
            <Gap>programul și tarifele stației ITP.</Gap>
          </div>
          <Reach dept={depts.itp} />
        </div>
        <Shots items={[{ photo: photos.itpHall }, { photo: photos.itpCheck }, { photo: photos.itpOutside }]} />
      </section>
    </>
  )
}
