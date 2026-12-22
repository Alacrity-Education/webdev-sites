import { Ext, PageHead, Todo } from '@/site/components/ui'
import { CINEMA, FACEBOOK_CINEMA, PHONE_CINEMA, TICKETS } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/cinema',
  'Cinema Geo Saizescu',
  'Cinema Geo Saizescu din Râmnicu Vâlcea: prețuri 2D și 3D, rezervări, program de casierie și reguli.',
)

export default function Cinema() {
  return (
    <>
      <PageHead
        lead="Filme 2D și 3D într-⁠o sală de 174 de locuri, pe Bulevardul Tineretului nr. 2A."
        logo={{ src: '/cinema.svg', width: 260, height: 262 }}
        title="Cinema Geo Saizescu"
      >
        <p className="actions">
          <Ext className="btn" href={`${CINEMA}/program`}>
            Programul filmelor
          </Ext>
          <Ext className="btn btn-line" href={TICKETS.cinema}>
            Bilete online
          </Ext>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap split top">
          <div>
            <h2>Prețuri</h2>
            <table className="prices">
              <thead>
                <tr>
                  <th scope="col">Film</th>
                  <th scope="col">Întreg</th>
                  <th scope="col">Redus</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">2D</th>
                  <td>15 lei</td>
                  <td>10 lei</td>
                </tr>
                <tr>
                  <th scope="row">3D</th>
                  <td>20 lei</td>
                  <td>15 lei</td>
                </tr>
              </tbody>
            </table>
            <p>Ochelarii 3D costă 2 lei perechea și se pot refolosi.</p>
            <p>
              Prețul redus este pentru elevi, studenți și pensionari, cu un act doveditor.
              Persoanele cu dizabilități intră gratuit, cu un act doveditor, în limita locurilor.
            </p>
          </div>
          <div>
            <h2>Rezervări și casierie</h2>
            <dl className="facts">
              <dt>Telefon</dt>
              <dd>
                <a href={PHONE_CINEMA.href}>{PHONE_CINEMA.label}</a>
              </dd>
              <dt>Luni–vineri</dt>
              <dd>12:00–19:00</dd>
              <dt>Weekend</dt>
              <dd>11:00–19:00</dd>
            </dl>
            <p>
              <strong>Ridică biletele rezervate cu cel puțin 30 de minute înainte de film.</strong>{' '}
              După aceea, rezervarea se anulează.
            </p>
            <p>
              <Ext href={FACEBOOK_CINEMA}>Cinema Geo Saizescu pe Facebook</Ext>
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split top">
          <div>
            <h2>Înainte de film</h2>
            <ul className="rows">
              <li>Intrarea în sală începe cu 10 minute înainte de film.</li>
              <li>Un film rulează dacă sunt cel puțin 5 spectatori.</li>
              <li>Păstrează biletul până la ieșire.</li>
              <li>Nu se fotografiază, nu se filmează și nu se folosește telefonul în sală.</li>
              <li>Nu se intră cu mâncare sau băutură din afară, cu bagaje mari ori cu animale.</li>
            </ul>
            <p>
              <Ext href={`${CINEMA}/regulament`}>Regulamentul complet</Ext>
            </p>
          </div>
          <div>
            <h2>Ce înseamnă recomandările de vârstă</h2>
            <dl className="facts">
              <dt>AG</dt>
              <dd>Audiență generală</dd>
              <dt>AP-12</dt>
              <dd>Acordul părinților pentru copiii sub 12 ani</dd>
              <dt>N-15</dt>
              <dd>Nerecomandat sub 15 ani</dd>
              <dt>18</dt>
              <dd>Interzis minorilor</dd>
            </dl>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap prose">
          <h2>De la „Ostroveni” la „Geo Saizescu”</h2>
          <p>
            Cinematograful s-⁠a numit „Ostroveni” până în 2013, când Consiliul Local i-⁠a dat numele
            „Geo Saizescu”, prin Hotărârea nr. 318 din 13 decembrie. În aceeași sală joacă și{' '}
            <a href="/teatrul-ariel">Teatrul Ariel</a>.
          </p>
          <p>
            <Todo>fotografii cu sala și clădirea, accesul cu scaunul rulant</Todo>
          </p>
        </div>
      </section>
    </>
  )
}
