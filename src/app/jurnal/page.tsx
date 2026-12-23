import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Jurnal service | Roll Serv',
  'Lucrări și procedee din service-ul Roll Serv: vopsire prin hidrotransfer și înlocuirea distribuției la BMW X3.',
)

export default function Journal() {
  return (
    <>
      <PageHead title="Jurnal service">
        <p>Lucrări și procedee din service.</p>
      </PageHead>
      <div className="wrap rows">
        <article className="row" id="hidrotransfer">
          <div>
            <h2>Hidrotransfer</h2>
            <time dateTime="2016-06-01">1 iunie 2016</time>
          </div>
          <div className="flow">
            <p>
              Roll Serv și CEV Customs vopsesc elemente auto prin hidrotransfer, cu o experiență de peste 5 ani la data
              articolului. Modelele disponibile sunt, printre altele, carbon, cranii, metal, lemn și camuflaj.
            </p>
            <p>
              Recondiționăm elemente auto atât prin hidrotransfer, cât și prin vopsire normală. Folosim un lac rezistent la
              temperaturi înalte, astfel încât piesele din compartimentul motor sau din zona eșapamentului să nu se deterioreze.
            </p>
            <p>
              Procedeul se aplică pe plastic, metal, aliaje, fibră de sticlă și alte materiale: piese auto, laptopuri, telefoane,
              întrerupătoare, căni, arme de vânătoare.
            </p>
            <p>Folosim materiale din Germania și lac Glasurit.</p>
            <p>
              Comenzi, la data articolului:{' '}
              <a className="nb" href="tel:+40756202445">
                0756 202 445
              </a>
              . Pentru condițiile de acum, sunați la <Tel />.
            </p>
          </div>
        </article>
        <article className="row" id="distributie-bmw">
          <div>
            <h2>Înlocuire distribuție BMW X3</h2>
            <time dateTime="2015-03-30">30 martie 2015</time>
          </div>
          <div className="flow">
            <p>
              La motoarele BMW 2.0D cu distribuția pe lanț, situată între motor și cutia de viteze, motorul trebuie demontat de pe
              caroserie pentru înlocuirea kitului de distribuție.
            </p>
          </div>
        </article>
      </div>
    </>
  )
}
