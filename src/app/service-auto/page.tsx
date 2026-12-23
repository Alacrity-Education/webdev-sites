import React from 'react'
import { PageHead, Prices, Tel, WorkList } from '@/components/Bits'
import { Camber, Toe } from '@/components/Drawings'
import { pageMeta } from '@/site/meta'
import { allWorks } from '@/site/works'

export const metadata = pageMeta(
  'Service auto și geometrie',
  'Mecanică auto, diagnoză pentru toate mărcile și geometria roților la Klass Auto-Moto, Bacău. Telefon 0742 180 355.',
)

export default function Service() {
  return (
    <>
      <PageHead title="Service auto">
        <p>
          Facem verificări și reparații la toate tipurile de turisme și la utilitarele aferente (8+1). Echipa are experiență
          și calificări internaționale pentru mărci de renume.
        </p>
      </PageHead>

      <section className="wrap block" id="lucrari">
        <h2>Lucrări</h2>
        <p>Schimbăm, reglăm sau verificăm:</p>
        <WorkList works={allWorks} />
        <Tel className="button">Întrebați de preț: </Tel>
      </section>

      <section className="tint" id="geometrie">
        <div className="wrap block">
          <div className="two">
            <div>
              <h2>Geometria roților</h2>
              <p>
                Facem geometrie, nu doar convergență: reglăm unghiul de fugă, unghiul de cădere și unghiul de convergență.
              </p>
              <p>
                Lucrăm cu aparat HUNTER, pe un elevator-foarfecă de <span className="nb">5,5 m</span>, la autovehicule de cel
                mult <span className="nb">7,3 m</span> lungime. În majoritatea cazurilor, reglarea roților din față și din
                spate durează aproximativ <span className="nb">30 de minute</span>.
              </p>
            </div>
            <div>
              <Prices show={['geometry']} />
              <p>Confirmați prețul la telefon, înainte să veniți.</p>
              <Tel className="button">Sunați: </Tel>
            </div>
          </div>
          <div className="angles">
            <figure>
              <Camber />
              <figcaption>
                <h3>Unghiul de cădere</h3>
                <p>
                  Este unghiul roții privite din fața mașinii. Când e prea mare, anvelopa se uzează neuniform. Dacă diferă
                  mult între roțile din față, mașina trage <span className="nb">într-o</span> parte.
                </p>
              </figcaption>
            </figure>
            <figure>
              <Toe />
              <figcaption>
                <h3>Unghiul de convergență</h3>
                <p>
                  Se vede de sus: distanța dintre roțile aceleiași osii nu este aceeași în față și în spate. Influențează
                  comportarea în viraje și viteza cu care volanul revine pe poziția înainte.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="wrap two block">
        <div>
          <h2>Verificați geometria când</h2>
          <ul className="ticks">
            <li>ați lovit un obstacol</li>
            <li>anvelopele prezintă o uzură anormală sau neuniformă</li>
            <li>mașina se deplasează în lateral sau este instabilă la viteze mari</li>
            <li>volanul nu revine ușor după un viraj sau rămâne întors când mergeți drept</li>
            <li>cumpărați un set nou de anvelope</li>
            <li>înlocuiți un element al suspensiei sau al direcției</li>
          </ul>
          <p>Un reglaj corect reduce uzura anvelopelor și ajută la economia de carburant.</p>
        </div>
        <div id="dotari">
          <h2>Dotări</h2>
          <ul className="lines">
            <li>aparat de diagnoză pentru toate mărcile și testere dedicate pentru fiecare marcă</li>
            <li>stand de geometrie pentru turisme și autoutilitare</li>
            <li>echipamente de mecanică</li>
            <li>vulcanizare cu azot</li>
            <li>service pentru acumulatori</li>
            <li>echipament de climatizare</li>
            <li>
              <a href="/itp-auto">stație ITP clasa a II-a</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
