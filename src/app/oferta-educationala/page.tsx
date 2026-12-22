import { PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { EMAIL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/oferta-educationala',
  'Oferta educațională',
  'Cursuri de chitară, canto muzică ușoară și populară, mandolină, acordeon și orgă la Centrul Cultural „Chira Chiralina” Brăila.',
)

const COURSES = ['Chitară', 'Canto muzică ușoară', 'Canto muzică populară', 'Mandolină', 'Acordeon', 'Orgă']

export default async function Courses() {
  return (
    <>
      <PageHead
        lead="Cursuri anuale de muzică pentru copiii și tinerii din municipiul Brăila."
        title="Oferta educațională"
      />
      <section className="band">
        <div className="wrap split top">
          <div>
            <h2>Cursuri</h2>
            <ul className="courses">
              {COURSES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p>
              Pe lângă instruirea artistică, cursurile adaugă noțiuni de cultură generală și îi ajută pe adolescenți să
              se orienteze într-⁠o lume care se schimbă repede.
            </p>
          </div>
          <Pic className="shot" eager photo={await photo(6)} sizes="(min-width: 900px) 560px, 92vw" />
        </div>
      </section>
      <section className="band tint" id="inscriere">
        <div className="wrap split top">
          <div>
            <h2>Înscriere</h2>
            <p>Întreabă de locuri și de acte la telefon sau pe e-⁠mail, de luni până vineri, între 08:00 și 16:00.</p>
            <p className="actions">
              <a className="btn" href={PHONE.href}>
                Sună la {PHONE.label}
              </a>
              <a className="btn btn-line" href={`mailto:${EMAIL}`}>
                Scrie un e-⁠mail
              </a>
            </p>
          </div>
          <dl className="facts">
            <dt>Orar</dt>
            <dd>
              <Todo>zilele și orele fiecărui curs</Todo>
            </dd>
            <dt>Taxe</dt>
            <dd>
              <Todo>costul fiecărui curs</Todo>
            </dd>
            <dt>Vârste</dt>
            <dd>
              <Todo>vârsta pentru fiecare curs</Todo>
            </dd>
            <dt>Formular</dt>
            <dd>
              <Todo>formularul de înscriere</Todo>
            </dd>
          </dl>
        </div>
      </section>
      <section className="band">
        <div className="wrap prose">
          <h2>De la curs, pe scenă</h2>
          <p>
            Grupul folk „Generații”, coordonat de prof. Dumitru Popescu, reunește tineri din Cercul de Chitară al
            Centrului Cultural. Există din 1998 și are membri între 8 și 25 de ani.
          </p>
          <p>
            <a href="/despre-noi#formatii">Formațiile Centrului Cultural</a>
          </p>
        </div>
      </section>
    </>
  )
}
