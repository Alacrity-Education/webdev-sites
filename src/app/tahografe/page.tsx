import React from 'react'
import { Chart, Missing, Out, Tel } from '@/components/Bits'
import { company, pages } from '@/site/company'
import { pageMeta } from '@/site/meta'
import { groups } from '@/site/services'

export const metadata = pageMeta(
  'Tahografe: montare, verificare, calibrare | Denafel, Slatina',
  'Montare, verificări periodice, reparații și calibrare pentru tahografe analogice și digitale la Slatina. Telefon 0728 072 840.',
)

export default function Tachographs() {
  return (
    <>
      <div className="wrap head">
        <h1>Tahografe</h1>
        <p>
          Montăm, verificăm, reparăm și calibrăm tahografe analogice și digitale. {company.legal} este autorizată de Registrul Auto Român,
          după cum scrie pe <Out href={pages.tachographs}>pagina firmei despre tahografe</Out> (pagină fără dată;
          cereți autorizația în vigoare).
        </p>
        <div className="buttons">
          <Tel className="button">Sunați: </Tel>
        </div>
      </div>

      <section className="wrap block" id="servicii">
        <h2>Servicii și produse</h2>
        <div className="groups">
          {groups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul className="list">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="tint">
        <div className="wrap block two">
          <figure>
            <Chart alt="Diagramă rotundă de hârtie, cu orele pe margine. Dinspre margine spre centru: viteza, timpii de mers și de staționare, kilometrii." />
            <figcaption>
              Desen simplificat al unei diagrame. Dinspre margine spre centru: viteza, timpii de mers și de staționare, kilometrii.
            </figcaption>
          </figure>
          <div>
            <h2>Analogic sau digital</h2>
            <h3>Tahograf analogic</h3>
            <p>
              Înregistrează pe o diagramă de hârtie activitatea șoferului și a vehiculului: kilometrii parcurși, viteza și timpii de
              staționare. Diagrama ține 24 de ore, apoi se introduce una nouă.
            </p>
            <h3>Tahograf digital</h3>
            <p>
              Păstrează viteza, timpii de odihnă și celelalte date de drum. Fiecare utilizator are un card pe care se
              înregistrează și activitatea lui. Tahografele de generație nouă folosesc două surse de semnal, conform normelor europene.
            </p>
            <h3>Ce tahograf alegeți</h3>
            <p>Vă ajutăm să alegeți tahograful, limitatorul de viteză, stația radio CB sau încălzitorul. Sunați și spuneți ce vehicul aveți.</p>
            <Tel className="big" />
            <Missing>programul atelierului, tarifele și mărcile de tahografe.</Missing>
          </div>
        </div>
      </section>
    </>
  )
}
