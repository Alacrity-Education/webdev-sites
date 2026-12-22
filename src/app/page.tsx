import { ContactFacts } from '@/site/components/ContactFacts'
import { EventGroups } from '@/site/components/Events'
import { Fig, Pic } from '@/site/components/ui'
import { events, photo } from '@/site/content'
import { CHECKED, FACEBOOK, SCHOOL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/',
  null,
  'Concerte, festivaluri, concursuri și Școala Populară de Arte „Octav Enigărescu”, la Târgoviște.',
)

const TASKS = [
  ['Concerte și bilete', '/evenimente'],
  ['Înscriere la școala de arte', `${SCHOOL}#inscriere`],
  ['Concursul de literatură', '/mostenirea-vacarestilor'],
  ['Revista Armonia', '/revista-armonia'],
  ['Documente publice', '/informatii-publice'],
] as const

export default async function Home() {
  const [tower, chindia, muntenia, magazine, pupils, jury, yard] = await Promise.all(
    [1, 2, 3, 4, 5, 10, 11].map(photo),
  )
  return (
    <>
      <section className="hero">
        <Pic className="hero-pic" eager photo={tower!} sizes="(min-width: 900px) 100vw, 160vw" />
        <div className="hero-text">
          <h1>Centrul Județean de Cultură Dâmbovița</h1>
          <p>Concerte, festivaluri, cursuri de artă și tradiții dâmbovițene, la Târgoviște.</p>
          <p className="actions">
            <a className="btn btn-sun" href="/evenimente">
              Vezi evenimentele
            </a>
          </p>
        </div>
      </section>
      <nav aria-label="Cele mai căutate pagini" className="tasks-bar">
        <ul className="wrap tasks">
          {TASKS.map(([label, href]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="band">
        <div className="wrap">
          <h2>Evenimente</h2>
          <EventGroups checked={CHECKED} events={await events()} facebook={FACEBOOK} limit={4} />
          <p className="more">
            <a href="/programul-anual">Ce organizează centrul de-⁠a lungul anului</a>
          </p>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <Fig photo={pupils!}>Elevi de la clasa de pian, 2022. Foto: revista Armonia nr. 11</Fig>
          <div>
            <h2>Școala Populară de Arte „Octav Enigărescu”</h2>
            <p>Pian, canto, chitară, vioară, orgă, acordeon, pictură, design vestimentar, teatru, balet și dans modern.</p>
            <p>Fișele pentru anul școlar 2026–2027 se descarcă de pe pagina școlii.</p>
            <p className="actions">
              <a className="btn" href={`${SCHOOL}#inscriere`}>
                Înscriere și taxe
              </a>
              <a className="btn btn-line" href={`${SCHOOL}#discipline`}>
                Discipline și profesori
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Cele două orchestre</h2>
          <div className="two">
            <div>
              <Pic className="shot" photo={chindia!} sizes="(min-width: 800px) 560px, 92vw" />
              <h3>
                <a href="/orchestra-populara-chindia">Orchestra Populară „Chindia”</a>
              </h3>
              <p>Muzică populară, cu repertoriu din spațiul cultural dâmbovițean.</p>
            </div>
            <div>
              <Pic className="shot" photo={muntenia!} sizes="(min-width: 800px) 560px, 92vw" />
              <h3>
                <a href="/orchestra-simfonica-muntenia">Orchestra Simfonică „Muntenia”</a>
              </h3>
              <p>Concerte simfonice, camerale și festive, de la Ziua Culturii Naționale până la Crăciun.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap two">
          <div>
            <Pic className="shot" photo={jury!} sizes="(min-width: 800px) 560px, 92vw" />
            <h3>
              <a href="/mostenirea-vacarestilor">Concursul „Moștenirea Văcăreștilor”</a>
            </h3>
            <p>Laureații ediției a LVIII-a, din 5–6 noiembrie 2026, la poezie, proză, teatru și eseu.</p>
          </div>
          <div>
            <Pic className="shot" photo={magazine!} sizes="(min-width: 800px) 560px, 92vw" />
            <h3>
              <a href="/revista-armonia">Revista Armonia</a>
            </h3>
            <p>Revista de cultură a centrului poartă numele celei fondate la Târgoviște în 1881.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Ne găsești pe Strada Al. Ioan Cuza</h2>
            <ContactFacts />
          </div>
          <Fig photo={yard!}>
            Sextetul Orchestrei Simfonice „Muntenia”, în curtea instituției, 29 iulie 2022. Foto: revista Armonia nr. 11
          </Fig>
        </div>
      </section>
    </>
  )
}
