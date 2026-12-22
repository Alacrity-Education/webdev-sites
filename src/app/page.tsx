import { ContactFacts } from '@/site/components/ContactFacts'
import { EventGroups } from '@/site/components/Events'
import { Pic } from '@/site/components/ui'
import { events, photo } from '@/site/content'
import { CHECKED, FACEBOOK } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/',
  null,
  'Concerte, festivaluri, cursuri de muzică și plimbări pe Dunăre, la Casa Goangă din Piața Poligon, Brăila.',
)

export default async function Home() {
  const [house, night, boat, guitars] = await Promise.all([1, 2, 3, 6].map(photo))
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>
            Centrul Cultural și de Agrement <b>„Chira Chiralina”</b> Brăila
          </h1>
          <p>Concerte și cursuri de muzică la Casa Goangă, curse cu nava pe Dunăre.</p>
          <p className="actions">
            <a className="btn btn-gold" href="/agenda-culturala">
              Vezi agenda culturală
            </a>
            <a className="btn btn-ghost" href="/plimbari-pe-dunare">
              Plimbări pe Dunăre
            </a>
          </p>
        </div>
        <Pic className="hero-pic" eager photo={house!} sizes="(min-width: 900px) 62vw, 130vw" />
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Agenda culturală</h2>
          <EventGroups checked={CHECKED} events={await events()} facebook={FACEBOOK} limit={4} />
          <p className="more">
            <a href="/agenda-culturala">Toate evenimentele și festivalurile</a>
          </p>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <Pic className="shot" photo={boat!} sizes="(min-width: 900px) 560px, 92vw" />
          <div>
            <h2>O oră pe Dunăre</h2>
            <p>
              Nava „Chira Chiralina” ia la bord cel mult 25 de pasageri. În vara lui 2026, cursele au plecat la 10:00,
              11:15, 16:00 și 17:15, iar biletul a costat 35 de lei.
            </p>
            <p>Sezonul 2026 s-⁠a încheiat. Pentru grupuri, navele se pot închiria.</p>
            <p className="actions">
              <a className="btn" href="/plimbari-pe-dunare">
                Program, tarife și înscrieri
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Învață un instrument</h2>
            <p>
              Chitară, mandolină, acordeon, orgă sau canto: cursuri anuale pentru copiii și tinerii din Brăila.
            </p>
            <p className="actions">
              <a className="btn" href="/oferta-educationala">
                Vezi cursurile
              </a>
            </p>
            <h2>Citește cu „Coperți”</h2>
            <p>Clubul de lectură al Centrului Cultural: schimb de cărți, recenzii și dezbateri pentru tineri.</p>
            <p className="actions">
              <a className="btn btn-line" href="/clubul-de-lectura">
                Despre club
              </a>
            </p>
          </div>
          <Pic className="shot" photo={guitars!} sizes="(min-width: 900px) 560px, 92vw" />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <Pic className="shot" photo={night!} sizes="(min-width: 900px) 560px, 92vw" />
          <div>
            <h2>Ne găsești la Casa Goangă</h2>
            <ContactFacts />
          </div>
        </div>
      </section>
    </>
  )
}
