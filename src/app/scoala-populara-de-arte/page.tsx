import { Ext, Fig, PageHead, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { FORMS, OFFICIAL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/scoala-populara-de-arte',
  'Școala Populară de Arte „Octav Enigărescu”',
  'Discipline și profesori, fișe de înscriere pentru 2026–2027 și plata taxelor, la Târgoviște.',
)

/** From the official table of teachers, 2025, regrouped by discipline. */
const DEPARTMENTS: [string, [string, string][]][] = [
  [
    'Muzică',
    [
      ['Pian', 'Andrei Andreea, Boghici Constantina, Ilie Romică, Radu Maria'],
      ['Canto, muzică populară și ușoară', 'Dan Cristina, Grigorescu Mirabela'],
      ['Canto clasic, muzică ușoară', 'Nae Adela'],
      ['Orgă și acordeon', 'Haralambie Daniel, Ilie Romică'],
      ['Chitară', 'Neicev Alior'],
      ['Vioară', 'Rusu Andreea'],
    ],
  ],
  [
    'Arte vizuale',
    [
      ['Pictură', 'Popa Barbara'],
      ['Pictură, artă modernă și grafică', 'Șerbănescu Mihai'],
      ['Design vestimentar, pictură pe sticlă', 'Mihălăchioiu Paula'],
    ],
  ],
  [
    'Teatru și dans',
    [
      ['Teatru', 'Lupu Ștefanis'],
      ['Balet, dans modern', 'Pătuleanu Rotari Daniela'],
    ],
  ],
]

export default async function School() {
  const [building, pupils] = await Promise.all([7, 5].map(photo))
  return (
    <>
      <PageHead
        lead="Cursuri de muzică, arte vizuale, teatru și dans, la Târgoviște."
        title="Școala Populară de Arte „Octav Enigărescu”"
      >
        <p className="actions">
          <a className="btn" href="#inscriere">
            Înscriere 2026–2027
          </a>
          <a className="btn btn-line" href="#taxe">
            Taxe
          </a>
          <a className="btn btn-line" href="#discipline">
            Discipline și profesori
          </a>
        </p>
      </PageHead>

      <section className="band" id="inscriere">
        <div className="wrap split top">
          <div className="prose">
            <h2>Înscriere în anul școlar 2026–2027</h2>
            <ol className="steps">
              <li>
                Întreabă de locuri libere la <a href={PHONE.href}>{PHONE.label}</a>, luni–vineri, 8:00–16:00.
              </li>
              <li>Descarcă și completează fișa. Pentru minori semnează reprezentantul legal.</li>
              <li>Depune fișa la școală.</li>
            </ol>
            <ul className="rows">
              {FORMS.map(([label, href]) => (
                <li key={href}>
                  <Ext href={href}>{label}</Ext>
                </li>
              ))}
            </ul>
            <p>
              <Todo>perioada de înscriere, locul de depunere, vârsta minimă și orarul claselor</Todo>
            </p>
          </div>
          <div className="prose">
            <h3>Ce prevede fișa de înscriere</h3>
            <ul className="plain">
              <li>Instituția repartizează cursantul la clasă și profesor, în funcție de locuri și de norme.</li>
              <li>Cursanții admiși vin la cursuri și participă la audiții, spectacole și concursuri.</li>
              <li>Taxa de școlarizare se plătește la termenele stabilite.</li>
            </ul>
            <Fig photo={building!}>Clădirea școlii, 2022. Foto: revista Armonia nr. 11</Fig>
          </div>
        </div>
      </section>

      <section className="band tint" id="taxe">
        <div className="wrap prose">
          <h2>Taxe</h2>
          <p>Plata taxelor școlare poate fi făcută și în contul:</p>
          <p className="account">
            <span>RO88 TREZ</span> <span>2712 1G33</span> <span>0800 XXXX</span>
          </p>
          <p className="note">
            Contul este publicat pe site-ul oficial exact așa, cu „XXXX” la final. Centrul Județean de Cultură Dâmbovița, CUI
            26955672.
          </p>
          <p>
            <Todo>valoarea taxei pentru fiecare disciplină, termenele de plată și reducerile</Todo>
          </p>
        </div>
      </section>

      <section className="band" id="discipline">
        <div className="wrap split top">
          <div>
            <h2>Discipline și profesori</h2>
            {DEPARTMENTS.map(([name, rows]) => (
              <div key={name}>
                <h3 className="sub">{name}</h3>
                <dl className="pairs" style={{ marginTop: '0.75rem' }}>
                  {rows.map(([course, teachers]) => (
                    <div key={course}>
                      <dt>{course}</dt>
                      <dd>{teachers}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            <p className="note" style={{ marginTop: '1.5rem' }}>
              După{' '}
              <Ext href={`${OFFICIAL}/informatii-de-interes-public`}>tabelul oficial al profesorilor, 2025</Ext>. Numele de
              familie este primul.
            </p>
          </div>
          <div className="prose">
            <Fig photo={pupils!}>
              Elevi de la clasa de pian a profesoarei Andreea Andrei, 2022. Foto: revista Armonia nr. 11
            </Fig>
            <h3>Pe scenă</h3>
            <p>
              În primăvara lui 2022, elevii de la pian și canto au avut trei concerte la Muzeul de Istorie din Târgoviște.
              Programul pe 2025 a prevăzut și o serbare de Crăciun a școlii.
            </p>
            <p>La absolvirea cursurilor, școala eliberează diplome de participare.</p>
          </div>
        </div>
      </section>
    </>
  )
}
