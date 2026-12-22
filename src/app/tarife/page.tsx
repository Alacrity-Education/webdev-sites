import { SeatPlan } from '@/site/components/SeatPlan'
import { Ext, PageHead, Todo } from '@/site/components/ui'
import { DOCS, EMAIL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/tarife',
  'Tarife închiriere spații',
  'Tarifele de închiriere a sălilor Centrului Cultural „Drăgan Muntean” Deva, planurile sălilor și cererile de descărcat.',
)

export default function Rates() {
  return (
    <>
      <PageHead
        lead="Două săli de spectacole, o sală de curs, Holul mare și Căminul Cultural Sântuhalm."
        title="Tarife închiriere spații"
      />
      <section className="band">
        <div className="wrap split top">
          <div>
            <h2>Tarife</h2>
            <dl className="rates">
              <div>
                <dt>
                  Sala mare de spectacole <span>spectacol</span>
                </dt>
                <dd>600 lei/oră</dd>
              </div>
              <div>
                <dt>
                  Sala mare de spectacole <span>montare</span>
                </dt>
                <dd>300 lei/oră</dd>
              </div>
              <div>
                <dt>Sala mică, Amfiteatrul „Liviu Oros”</dt>
                <dd>300 lei/oră</dd>
              </div>
              <div>
                <dt>Sala curs</dt>
                <dd>50 lei/oră</dd>
              </div>
              <div>
                <dt>Hol mare</dt>
                <dd>50 lei/oră</dd>
              </div>
              <div>
                <dt>
                  Căminul Cultural Sântuhalm <span>eveniment privat</span>
                </dt>
                <dd>350 lei/zi</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2>Cum ceri o sală</h2>
            <p>Descarcă și completează cererea potrivită. În ea scrii spațiul, scopul, data și orele.</p>
            <ul className="downloads">
              <li>
                <Ext href={DOCS.cererePj}>Cerere pentru firme, asociații și fundații</Ext>
                <span>DOCX. Se anexează copia certificatului de înregistrare fiscală.</span>
              </li>
              <li>
                <Ext href={DOCS.cererePf}>Cerere pentru persoane fizice</Ext>
                <span>DOCX. Se anexează copia actului de identitate.</span>
              </li>
            </ul>
            <p>
              Întreabă întâi dacă data este liberă: <a href={PHONE.href}>{PHONE.label}</a> sau{' '}
              <a className="break" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              .
            </p>
            <p>
              <Todo>unde se depune cererea și în cât timp vine răspunsul</Todo>
            </p>
            <h2>Gratuit</h2>
            <p>
              Spectacole umanitare și evenimente organizate de instituții partenere, instituții de învățământ și alte
              instituții publice.
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Planurile sălilor</h2>
          <div className="halls">
            <figure>
              <SeatPlan hall="mare" />
              <figcaption>
                <strong>Sala mare de spectacole, 550 de locuri</strong>
                <Ext href={DOCS.planMare}>Planul cu numerele locurilor</Ext>
              </figcaption>
            </figure>
            <figure>
              <SeatPlan hall="mica" />
              <figcaption>
                <strong>Sala mică, Amfiteatrul „Liviu Oros”, 115 locuri</strong>
                <Ext href={DOCS.planMica}>Planul cu numerele locurilor</Ext>
              </figcaption>
            </figure>
          </div>
          <p>
            <Todo>fotografii din săli, dimensiunile scenei, dotările de sunet și lumini, accesul cu scaun rulant</Todo>
          </p>
        </div>
      </section>
    </>
  )
}
