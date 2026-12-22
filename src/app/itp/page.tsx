import React from 'react'
import { Missing, Out, Tel } from '@/components/Bits'
import { pages } from '@/site/company'
import { pageMeta } from '@/site/meta'
import { intervals } from '@/site/services'

export const metadata = pageMeta(
  'Inspecție tehnică periodică (ITP) | Denafel, Slatina',
  'La cât timp se face ITP, pe categorii de vehicule, după pagina firmei Denafel din Slatina. Telefon 0728 072 840.',
)

export default function Itp() {
  return (
    <>
      <div className="wrap head">
        <h1>Inspecție tehnică periodică</h1>
        <p>Intervalul la care ITP este obligatorie depinde de categoria vehiculului.</p>
      </div>

      <section className="wrap split block">
        <div>
          <h2>La cât timp se face ITP</h2>
          <p className="notice">
            Intervalele sunt cele de pe <Out href={pages.itp}>pagina ITP a firmei</Out>, care nu are dată (citită la 22 decembrie 2026).
            Regulile pot fi altele acum: confirmați la <Tel /> înainte să vă bazați pe ele.
          </p>
          {intervals.map((g) => (
            <table key={g.title}>
              <caption>{g.title}</caption>
              <thead className="sr">
                <tr>
                  <th scope="col">Categoria</th>
                  <th scope="col">Intervalul</th>
                </tr>
              </thead>
              <tbody>
                {g.rows.map((r) => (
                  <tr key={r.what}>
                    <th scope="row">
                      {r.what}
                      {r.note && (
                        <a aria-label="Vedeți nota despre prima inspecție" className="star" href="#prima-inspectie">
                          *
                        </a>
                      )}
                    </th>
                    <td>la {r.every}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
          <p id="prima-inspectie">
            * Prima inspecție se face la un an dacă vehiculul era nou la prima înmatriculare în România. Este valabil pentru vehiculele cu
            mai mult de 8 locuri pe scaune în afara locului conducătorului, pentru taxi, vehicule de închiriat și școală de șoferi.
          </p>
        </div>
        <aside>
          <h2>Înainte să veniți</h2>
          <p>Sunați ca să aflați programul și ce acte aduceți.</p>
          <Tel className="big" />
          <Missing>programul stației, tariful ITP și categoriile de vehicule primite.</Missing>
          <h2>Pe site-⁠ul firmei</h2>
          <ul className="links">
            <li>
              <Out href={pages.papers}>Acte necesare ITP</Out>
            </li>
            <li>
              <Out href={pages.validity}>Verifică valabilitatea ITP</Out>
            </li>
            <li>
              <Out href={pages.law}>Legislație ITP</Out>
            </li>
          </ul>
        </aside>
      </section>
    </>
  )
}
