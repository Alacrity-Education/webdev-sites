import { EventGroups } from '@/site/components/Events'
import { SeatPlan } from '@/site/components/SeatPlan'
import { Ext, Eyes, Pic, Todo } from '@/site/components/ui'
import { events, photo } from '@/site/content'
import { CHECKED, DIRECTIONS, EMAIL, FACEBOOK, PHONE } from '@/site/facts'
import { FESTIVALS } from '@/site/festivals'
import { formatRange } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/',
  null,
  'Spectacole, festivaluri, cursuri gratuite și săli de închiriat la Centrul Cultural „Drăgan Muntean” din Deva, Piața Victoriei nr. 7.',
)

export default async function Home() {
  const [night, square, all] = [await photo(1), await photo(2), await events()]
  return (
    <>
      <section className="hero">
        <div className="hero-pic">
          <Pic eager photo={night} sizes="(min-width: 1024px) 78vw, 150vw" />
        </div>
        <div className="wrap hero-text">
          <h1>
            Centrul Cultural
            <br />
            „Drăgan Muntean”
            <br />
            Deva
          </h1>
          <p>Scena orașului din 1975: concerte, teatru, festivaluri și cursuri în Piața Victoriei.</p>
          <p className="actions">
            <a className="btn btn-gold" href="/evenimente">
              Vezi evenimentele
            </a>
            <a className="btn btn-ghost" href="/tarife">
              Închiriază o sală
            </a>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Evenimente</h2>
          <EventGroups checked={CHECKED} events={all} facebook={FACEBOOK} limit={4} />
          <p className="more">
            <a href="/evenimente#agenda">Agenda Culturală 2026, cu toate evenimentele</a>
          </p>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>Festivaluri</h2>
          <ul className="fests">
            {FESTIVALS.map((f) => (
              <li key={f.slug}>
                <a href={`/festivaluri/${f.slug}`}>
                  <h3>{f.name}</h3>
                  <span className="fest-lead">{f.lead}</span>
                  <span className="fest-date">
                    {f.edition}
                    <br />
                    {formatRange(f.start, f.end)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Săli de închiriat</h2>
            <dl className="rates">
              <div>
                <dt>
                  Sala mare de spectacole
                  <span>550 de locuri</span>
                </dt>
                <dd>600 lei/oră</dd>
              </div>
              <div>
                <dt>
                  Sala mică, Amfiteatrul „Liviu Oros”
                  <span>115 locuri</span>
                </dt>
                <dd>300 lei/oră</dd>
              </div>
              <div>
                <dt>Sala curs și Hol mare</dt>
                <dd>50 lei/oră</dd>
              </div>
            </dl>
            <p className="actions">
              <a className="btn" href="/tarife">
                Tarife și cereri
              </a>
            </p>
          </div>
          <div className="plan">
            <SeatPlan hall="mare" />
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <div>
            <h2>Învață și urcă pe scenă</h2>
            <p>
              Dans popular cu Ansamblul Folcloric „Silvana”, dans modern gratuit pentru elevi, teatru cu trupa
              ProScenium și o trupă nouă de muzică și dansuri romani.
            </p>
            <p className="actions">
              <a className="btn" href="/formatii-si-cursuri">
                Formații și cursuri
              </a>
            </p>
          </div>
          <Eyes className="big-eyes" />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <Pic className="shot" photo={square} sizes="(min-width: 900px) 560px, 92vw" />
          <div>
            <h2>Ne găsești în Piața Victoriei</h2>
            <dl className="facts">
              <dt>Adresă</dt>
              <dd>
                Piața Victoriei nr. 7, Deva
                <br />
                <Ext href={DIRECTIONS}>Vezi pe hartă</Ext>
              </dd>
              <dt>Telefon</dt>
              <dd>
                <a href={PHONE.href}>{PHONE.label}</a>
              </dd>
              <dt>E-mail</dt>
              <dd>
                <a className="break" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </dd>
              <dt>Program</dt>
              <dd>
                <Todo>programul secretariatului și al casei de bilete</Todo>
              </dd>
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}
