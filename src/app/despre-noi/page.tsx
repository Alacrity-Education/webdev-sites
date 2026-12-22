import { PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/despre-noi',
  'Despre Noi',
  'Istoria și activitatea Centrului Cultural „Drăgan Muntean” Deva: clădirea din 1975, festivalurile, turneele și artiștii care au urcat pe scenă.',
)

const YEARS = [
  ['1975', 'Este inaugurată clădirea din Piața Victoriei. Instituția se numește Casa de Cultură Deva.'],
  ['2002', 'Primește numele lui Drăgan Muntean, interpret de muzică populară.'],
  ['2013', 'Devine Centrul Cultural „Drăgan Muntean” Deva.'],
] as const

const TOURS = [
  'Melodie, Dor, Magie',
  'ConcertMaestro',
  'Flautul Fermecat',
  'Pianul Călător',
  'Orgile României',
  'Un artist, un pian și un țambal',
  'Clasic la puterea a treia',
  'Zâmbetul Muzicii',
  'Vioara și Enescu',
  'Bella Voce, Bella Musica',
]
const YEARLY = [
  'Serbările Cetății',
  'Ziua Recoltei',
  'Ziua Națională a României',
  'Concerte simfonice',
  'Târgul de Crăciun',
  'Concertul de colinde',
  'Revelionul în aer liber',
]

export default async function About() {
  const [square, view] = [await photo(2), await photo(3)]
  return (
    <>
      <PageHead
        lead="De cinci decenii, Centrul Cultural „Drăgan Muntean” Deva este inima vie a culturii devene: un spațiu al artei, al educației și al întâlnirilor care unesc generații."
        title="Despre Noi"
      />
      <section className="band">
        <div className="wrap split top">
          <Pic className="shot" eager photo={square} sizes="(min-width: 900px) 560px, 92vw" />
          <div className="prose">
            <h2>Cine suntem</h2>
            <p>
              Suntem o instituție publică cu personalitate juridică, aflată în subordinea Consiliului Local al
              Municipiului Deva.
            </p>
            <p>
              Organizăm și găzduim festivaluri, spectacole, concursuri, expoziții, târguri, conferințe și sesiuni
              științifice, împreună cu autorități publice, organizații neguvernamentale, instituții culturale și artiști
              din țară și din străinătate.
            </p>
            <p>
              Tot aici a funcționat și Universitatea Populară, cu cursuri de muzică, coregrafie, artă populară, limbi
              străine și meșteșuguri tradiționale.
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <h2>Istoric</h2>
          <ol className="years">
            {YEARS.map(([y, t]) => (
              <li key={y}>
                <b>{y}</b>
                <p>{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>Ce poți vedea într-⁠un an</h2>
          <div className="cols">
            <div>
              <h3>Turnee naționale</h3>
              <ul className="plain">
                {TOURS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Evenimente anuale</h3>
              <ul className="plain">
                {YEARLY.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Festivaluri</h3>
              <p>
                „Stelele Cetății”, „Deva Music Star”, „Liviu Oros”, „Face of Dance” și multe altele, de la jazz la
                folclor.
              </p>
              <p>
                <a href="/festivaluri">Toate festivalurile</a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Pic className="wide" photo={view} sizes="100vw" />
      <section className="band">
        <div className="wrap prose">
          <h2>Cine a urcat pe scenă</h2>
          <p>
            Au avut stagiuni sau microstagiuni la Deva Filarmonica de Stat „Transilvania”, Teatrul Național din
            Cluj-Napoca, Filarmonica „Banatul” din Timișoara, Filarmonica de Stat Sibiu, Filarmonica din Arad și Teatrul
            Național „Radu Stanca” din Sibiu.
          </p>
          <p>
            Scena a găzduit și Baletul din Sankt Petersburg, Orchestra Simfonică Radio din Ucraina, Filarmonica din
            Viena, Orchestra di Teatro D’Opera Italiana, Baletul și Corul Opera Vox și Teatrul de Comedie București.
          </p>
          <p>
            Printre artiști: Gheorghe Dinică, Mircea Albulescu, Dem Rădulescu, Radu Beligan, Draga Olteanu Matei, Tamara
            Buciuceanu, Ion Caramitru, Horațiu Mălăele, Stela Popescu, Florin Piersic, Maia Morgenstern, Tudor Gheorghe,
            Gheorghe Zamfir, Dumitru Fărcaș, Veta Biriș, Angela Similea, Paula Seling, Loredana Groza, Andra, Horia
            Brenciu, Phoenix, Holograf și Compact.
          </p>
          <h2>Oamenii care au pus bazele</h2>
          <p>
            La cercurile și formațiile de altădată, de la orchestră, cenaclu literar și teatru de păpuși la șah,
            filatelie și atelier foto, au fost lectori Sandu Popescu, Mircea Lac, Titus Burducea, Mircea Olteanu, Liviu
            Oros, Ștefan Mezei, Vasile Molodeț, Ionel Bujor, Ștefan Răduț și Constantin Clemente.
          </p>
        </div>
      </section>
    </>
  )
}
