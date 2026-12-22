import { EventList, NextEvent } from '@/site/components/Events'
import { Offices } from '@/site/components/Offices'
import { Places } from '@/site/components/Places'
import { Arc, Docs, Ext, Pic, Todo } from '@/site/components/ui'
import { cards, documents, photo } from '@/site/content'
import { ARIEL, CHECKED, CINEMA, EXAMS, TICKETS } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/',
  null,
  'Concerte la Filarmonica „Ion Dumitrescu”, spectacole la Teatrul Ariel și filme la Cinema Geo Saizescu: program, bilete și adrese în Râmnicu Vâlcea.',
)

const PARTS = [
  {
    name: 'Filarmonica „Ion Dumitrescu”',
    href: '/filarmonica',
    logo: { src: '/filarmonica.svg', width: 362, height: 312 },
    text: 'Orchestra simfonică și Corul Euphonia cântă lunea, de la 19:00, în Sala Lahovari.',
    tickets: TICKETS.filarmonica,
  },
  {
    name: 'Teatrul Ariel',
    href: '/teatrul-ariel',
    logo: { src: '/teatrul-ariel.svg', width: 206, height: 312 },
    text: 'Spectacole pentru copii și adulți, la Cinema Geo Saizescu și în Sala Studio din Parcul Zăvoi.',
    tickets: TICKETS.ariel,
  },
  {
    name: 'Cinema Geo Saizescu',
    href: '/cinema',
    logo: { src: '/cinema.svg', width: 260, height: 262 },
    text: 'Filme 2D și 3D pe Bulevardul Tineretului, cu bilete de la 10 lei.',
    tickets: TICKETS.cinema,
  },
]

export default async function Home() {
  const [hero, all, docs] = [await photo(1), await cards(), await documents()]
  return (
    <>
      <section className="hero">
        <Pic
          eager
          className="hero-pic"
          photo={hero}
          sizes="(max-width: 700px) 1050px, (max-width: 1200px) 1400px, 100vw"
        />
        <div className="hero-band">
          <div className="wrap hero-row">
            <div>
              <h1>
                Centrul Cultural Municipal <span>Râmnicu Vâlcea</span>
              </h1>
              <p>Filarmonica, teatrul și cinematograful orașului, într-⁠un singur loc.</p>
              <p className="actions">
                <a className="btn btn-gold" href="/program">
                  Vezi programul
                </a>
                <a className="btn btn-ghost" href="/bilete">
                  Bilete și prețuri
                </a>
              </p>
            </div>
            <NextEvent checked={CHECKED} events={all} />
          </div>
        </div>
      </section>

      <section aria-label="Filarmonica, Teatrul Ariel și Cinema Geo Saizescu" className="band">
        <ul className="wrap parts">
          {PARTS.map((p, i) => (
            <li key={p.href}>
              <div className="part-logo">
                <img alt="" {...p.logo} />
                {i < 2 && <Arc className="part-arc" />}
              </div>
              <h2>
                <a href={p.href}>{p.name}</a>
              </h2>
              <p>{p.text}</p>
              <p>
                <Ext href={p.tickets}>Bilete pe bilete.ro</Ext>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>Program</h2>
          <div className="program">
            <EventList
              checked={CHECKED}
              empty="Niciun eveniment viitor în lista citită de pe site-urile oficiale pe 22 decembrie 2026."
              events={all}
              limit={3}
              show="next"
            />
            <div className="also">
              <div>
                <h3>La teatru</h3>
                <p>
                  <Todo>spectacolele din ianuarie 2027</Todo>
                </p>
                <p>
                  <Ext href={ARIEL}>Site-⁠ul Teatrului Ariel</Ext>
                </p>
              </div>
              <div>
                <h3>La cinema</h3>
                <p>Filmele și orele se schimbă de la o zi la alta.</p>
                <p>
                  <Ext href={`${CINEMA}/program`}>Programul zilei</Ext>
                </p>
              </div>
            </div>
          </div>
          <p className="more">
            <a href="/program">Tot programul și evenimentele trecute</a>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Unde ne găsești</h2>
          <Places />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>Agenții de bilete</h2>
          <Offices />
          <p className="more">
            <a href="/bilete">Prețuri, abonamente și reduceri</a>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap split top">
          <div>
            <h2>Informații publice</h2>
            <p>Regulamente, bugete, achiziții și declarații, pe categorii.</p>
            <p className="actions">
              <a className="btn" href="/informatii-publice">
                Toate documentele
              </a>
              <Ext className="btn btn-line" href={EXAMS}>
                Concursuri și examene
              </Ext>
            </p>
          </div>
          <Docs items={docs.organizare.slice(0, 3)} />
        </div>
      </section>
    </>
  )
}
