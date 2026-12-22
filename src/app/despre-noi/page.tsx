import { Festivals } from '@/site/components/Festivals'
import { PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/despre-noi',
  'Despre noi',
  'Centrul Cultural și de Agrement „Chira Chiralina” Brăila: Casa Goangă, formațiile, festivalurile, filialele și conducerea.',
)

const GROUPS = [
  ['Corul Bărbătesc „Armonia”', 'Dirijor: preot prof. Ioan Păvăloiu'],
  ['Grupul folk „Generații”', 'Coordonator: prof. Dumitru Popescu. Din 1998, membri între 8 și 25 de ani'],
  ['Grupul „Neranțula”', 'Coordonator: prof. Dumitru Popescu'],
  ['Ansamblul Folcloric „Dunăreanca”', 'Instructor coregraf: Nicușor Dragomir'],
  ['Grupul folcloric „Chiralina”', 'Coordonator: prof. Maria Radu'],
  ['Ansamblul vocal-⁠instrumental „Valurile Dunării”', null],
  ['Clubul Umoriștilor Brăileni „Ștefan Tropcea”', 'Arbitrează Întâlnirea epigramiștilor'],
] as const

const QUOTES = [
  [
    'Onorând trecutul, așa cum s-⁠a făcut restaurând casa natală a lui Petre Ștefănescu-⁠Goangă, devenită muzeu, înțelegem mai bine propria noastră identitate și deschidem punți spre viitor tinerelor generații.',
    'Mariana Nicolesco',
    null,
  ],
  [
    'Am avut plăcerea să admir frumusețea acestui loc încărcat de muzică și armonie, dar și eforturile de reabilitare și de conservare a unicității lui.',
    'Iulia Șerban',
    'DG REGIO, Comisia Europeană',
  ],
  [
    'Ne-⁠am oprit azi să ne amintim lucruri și oameni ce NU pot fi uitate.',
    'Dan Ionescu',
    'nepotul lui Goangă',
  ],
] as const

export default async function About() {
  const [night, choir] = [await photo(2), await photo(5)]
  return (
    <>
      <PageHead
        lead="Promovăm cultura și arta, susținem creația locală și organizăm spectacole, cursuri și plimbări pe Dunăre pentru toți brăilenii."
        title="Despre noi"
      />
      <section className="band" id="casa-goanga">
        <div className="wrap split">
          <Pic className="shot" eager photo={night} sizes="(min-width: 900px) 560px, 92vw" />
          <div className="prose">
            <h2>Casa Goangă</h2>
            <p>
              Centrul Cultural lucrează în Casa Memorială „Petre Ștefănescu-⁠Goangă”, clădire de patrimoniu din centrul
              vechi al Brăilei, restaurată printr-⁠un proiect cu finanțare europeană.
            </p>
            <p>
              Sediul anterior, din strada Polonă nr. 14, a fost retrocedat urmașilor proprietarului în aprilie 2007.
            </p>
          </div>
        </div>
      </section>

      <section className="band tint" id="formatii">
        <div className="wrap split top">
          <div>
            <h2>Formații</h2>
            <ul className="rows">
              {GROUPS.map(([name, note]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  {note && <span className="note">{note}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="prose">
            <Pic className="shot" photo={choir} sizes="(min-width: 900px) 560px, 92vw" />
            <p>
              Membrii formațiilor cântă în instituții de cult, în spectacole caritabile pentru copiii din centrele de
              asistență socială și pentru vârstnicii din cămine, și la evenimente făcute cu liceele, școlile și
              grădinițele din oraș.
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="festivaluri">
        <div className="wrap">
          <h2>Festivaluri și concursuri</h2>
          <Festivals />
        </div>
      </section>

      <section className="band tint" id="cartea-de-onoare">
        <div className="wrap">
          <h2>Din Cartea de Onoare</h2>
          <div className="quotes">
            {QUOTES.map(([q, who, role]) => (
              <figure key={who}>
                <blockquote>„{q}”</blockquote>
                <figcaption>
                  {who}
                  {role && <span className="note">{role}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="organizare">
        <div className="wrap split top">
          <div className="prose">
            <h2>Organizare</h2>
            <p>
              Suntem o instituție publică aflată sub autoritatea Consiliului Local Municipal Brăila. Din 1 ianuarie 2025,
              Centrul Cultural și de Agrement continuă activitatea Casei de Cultură a Municipiului Brăila.
            </p>
            <p>
              Centrul este și autoritate portuară pentru malul stâng al Dunării, între kilometrii 170+875 și 175+800.
            </p>
            <p>
              <a href="/informatii-publice">Regulamente, tarife și bugete</a>
            </p>
          </div>
          <dl className="facts">
            <dt>Manager</dt>
            <dd>Emanoil Ciucașu</dd>
            <dt>Filiale</dt>
            <dd>
              Căminul Cultural Nedelcu Chercea, strada Comuna din Paris
              <br />
              Căminul Cultural Radu Negru, strada Grigore Alexandrescu
              <br />
              <Todo>programul și activitățile filialelor</Todo>
            </dd>
            <dt>Compartimente</dt>
            <dd>
              Financiar, Resurse Umane, Administrativ
              <br />
              Juridic și Achiziții
              <br />
              Implementare Evenimente
              <br />
              Administrare Portuară
            </dd>
          </dl>
        </div>
      </section>
    </>
  )
}
