import { Ext, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { BOOKING_HOURS, EMAIL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/plimbari-pe-dunare',
  'Plimbări pe Dunăre',
  'Curse de agrement de o oră pe Dunăre, la Brăila, cu nava „Chira Chiralina”: program, tarif, înscrieri și închirierea navelor.',
)

const RUNS = ['10:00–11:00', '11:15–12:15', '16:00–17:00', '17:15–18:15']
const BOATS = [
  {
    id: 3,
    name: 'Chira Chiralina',
    text: 'Construită în 2020. Salon cu bănci și mese, punte deschisă, minibar cu frigider, două televizoare și un grup sanitar care poate fi folosit și de persoane cu dizabilități.',
    facts: [
      ['Pasageri', 'cel mult 25'],
      ['Lungime și lățime', '16,98 m × 4 m'],
      ['Motor', 'diesel, 200 CP'],
      ['Echipaj', '3 persoane'],
      ['Închiriere, în marș', '670 lei/oră'],
      ['Închiriere, în staționare', '174 lei/oră'],
    ],
  },
  {
    id: 4,
    name: 'Lacu Sărat',
    text: 'Construită în 1990 la Șantierul Naval Brăila. Două saloane cu 60 de locuri la mese, punte de promenadă, aragaz, ladă frigorifică, aer condiționat și două grupuri sanitare.',
    facts: [
      ['Pasageri', 'cel mult 90'],
      ['Lungime și lățime', '30,40 m × 5,5 m'],
      ['Motor', 'diesel, 400 CP'],
      ['Echipaj', '4 persoane'],
      ['Închiriere, în marș', '1621 lei/oră'],
      ['Închiriere, în staționare', '680 lei/oră'],
    ],
  },
]

export default async function Cruises() {
  const boats = await Promise.all(BOATS.map(async (b) => ({ ...b, photo: await photo(b.id) })))
  return (
    <>
      <PageHead
        lead="Curse de agrement de o oră cu nava „Chira Chiralina”, în rada Portului civil Brăila."
        title="Plimbări pe Dunăre"
      >
        <p className="actions">
          <a className="btn" href="#inscrieri">
            Cum te înscrii
          </a>
          <a className="btn btn-line" href="#nave">
            Închiriază o navă
          </a>
        </p>
      </PageHead>

      <section className="band" id="program">
        <div className="wrap split top">
          <div>
            <h2>Programul curselor</h2>
            <ol className="runs">
              {RUNS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ol>
            <p>
              Tarif: 35 de lei de persoană.
              <span className="note">
                După pagina oficială a curselor, actualizată în iulie 2026.{' '}
                <Ext href="https://www.culturabraila.ro/wp-content/uploads/2026/01/HCLM-467-ajustare-tarife.pdf">HCLM 467 din 31 iulie 2025</Ext> prevedea 30 de lei.
              </span>
            </p>
          </div>
          <div className="notice">
            <p>
              <strong>Sezonul 2026 s-⁠a încheiat.</strong> În program au fost 1 iunie și toate zilele de sâmbătă și
              duminică dintre 4 și 26 iulie 2026.
            </p>
            <p>
              <Todo>zilele, orele și tariful pentru sezonul 2027</Todo>
            </p>
          </div>
        </div>
      </section>

      <section className="band tint" id="inscrieri">
        <div className="wrap split top">
          <div>
            <h2>Cum te înscrii</h2>
            <ol className="steps">
              <li>
                Sună la <a href={PHONE.href}>{PHONE.label}</a> sau scrie la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                Înscrierile se fac {BOOKING_HOURS}.
              </li>
              <li>Spune numele, prenumele și telefonul persoanei de contact, câte persoane sunteți și cursa aleasă.</li>
              <li>Vino la îmbarcare cu 15 minute înainte. Urci la bord cu biletul de călătorie.</li>
            </ol>
          </div>
          <div className="prose">
            <h3>Bine de știut</h3>
            <p>
              O cursă pleacă doar dacă sunt cel puțin 17 pasageri. Nava ia la bord cel mult 25. Dacă o cursă nu se
              face, cei înscriși sunt anunțați prin telefon.
            </p>
            <p>
              Biletele gratuite prevăzute de Legea nr. 448/2006 nu se acordă, pentru că navele nu fac curse regulate
              între localități.
            </p>
            <p>
              <Todo>locul de îmbarcare</Todo>
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="nave">
        <div className="wrap">
          <h2>Navele</h2>
          <div className="boats">
            {boats.map((b) => (
              <article key={b.name}>
                <Pic className="shot" photo={b.photo} sizes="(min-width: 900px) 560px, 92vw" />
                <h3>{b.name}</h3>
                <p>{b.text}</p>
                <dl className="rates">
                  {b.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <p className="note rates-note">
            Tarifele de închiriere sunt de pe aceeași pagină oficială, din iulie 2026. În HCLM 467 din 31 iulie 2025, ele
            erau 633,56 și 164,84 lei/oră pentru „Chira Chiralina”, 1648,36 și 691,49 lei/oră pentru „Lacu Sărat”.
          </p>
        </div>
      </section>

      <section className="band tint" id="excursii">
        <div className="wrap split top">
          <div>
            <h2>Excursii pentru grupuri</h2>
            <p>
              Pe bază de contract se organizează excursii de o zi pentru turiști și excursii pe alte trasee pentru
              grupuri organizate, pe teritoriul FLAG Brăila.
            </p>
            <p className="actions">
              <a className="btn" href={PHONE.href}>
                Sună la {PHONE.label}
              </a>
            </p>
          </div>
          <div className="prose">
            <h3>Legislație</h3>
            <p>
              Ordonanța nr. 42/1997 privind navigația civilă; Ordonanța nr. 22/1999 privind administrarea porturilor și
              a căilor navigabile, modificată prin OUG nr. 86/2007 și Legea nr. 108/2010; HG nr. 535/2000; HG nr.
              758/2005. Textele sunt pe <Ext href="http://legislatie.just.ro/">legislatie.just.ro</Ext>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
