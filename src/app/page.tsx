import { EventGroups } from '@/site/components/Events'
import { ChurchCard, Cover, Pic, Stitch, Todo } from '@/site/components/ui'
import { churches, events, photos, publications } from '@/site/content'
import { ADDRESS, CHECKED, EMAIL, FACEBOOK, MOBILE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/',
  null,
  'Spectacole folclorice, cercetare etnografică, revista Brâul, cărți, albume și Orchestra „Cununa Transilvană”. Instituție de cultură a Consiliului Județean Cluj.',
)

const PICK = ['Ticu', 'Bucea', 'Păniceni', 'Bălcești']

export default async function Home() {
  const [pics, all, pub, ch] = [await photos(), await events(), await publications(), await churches()]
  const news = [pub.periodice[0]!, pub.carti[0]!, pub.audio[0]!, pub.periodice[1]!]
  return (
    <>
      <section className="hero">
        <Pic className="hero-pic" eager photo={pics.calna} sizes="(min-width: 900px) 100vw, 160vw" />
        <div className="wrap hero-text">
          <h1>
            <span>Centrul de Cultură și Artă</span> Tradiții Clujene
          </h1>
          <p>Cercetăm, păstrăm și ducem pe scenă tradițiile județului Cluj.</p>
          <p className="actions">
            <a className="btn btn-cream" href="/evenimente">
              Vezi evenimentele
            </a>
            <a className="btn btn-ghost" href="/editura">
              Cărți, reviste, muzică
            </a>
          </p>
        </div>
        <p className="credit">Biserica de lemn din Calna, 1671. Foto: Nicu Cherciu</p>
      </section>

      <section className="wrap band">
        <h2>Evenimente</h2>
        <EventGroups checked={CHECKED} events={all.slice(0, 6)} facebook={FACEBOOK} limit={4} />
        <p className="more">
          <a href="/evenimente">Toate evenimentele din 2026</a>
        </p>
      </section>

      <section className="tint band">
        <div className="wrap">
          <h2>Editura „Tradiții Clujene”</h2>
          <p>Revista Brâul, albume de etnografie și muzică din satele județului.</p>
          <ul className="covers four">
            {news.map((n) => (
              <Cover item={n} key={n.href} />
            ))}
          </ul>
          <p className="more">
            <a href="/editura">Toate publicațiile</a>
          </p>
        </div>
      </section>

      <section className="wrap band">
        <h2>Biserici de lemn clujene</h2>
        <p>
          Județul Cluj are 77 de biserici de lemn vechi pe Lista Monumentelor Istorice, potrivit{' '}
          <a href="/cercetare/biserici-de-lemn">pliantului Centrului</a>. Cercetătorii Centrului le
          descriu, una câte una: istoric, arhitectură, pictură și stare de conservare.
        </p>
        <ul className="churches four">
          {PICK.map((s) => ch.find((c) => c.sat === s)!).map((c) => (
            <ChurchCard c={c} key={c.sat} />
          ))}
        </ul>
        <p className="more">
          <a href="/cercetare/biserici-de-lemn">Toate cele {ch.length} de prezentări</a>
        </p>
      </section>

      <section className="cream band">
        <div className="wrap split">
          <Pic className="shot" photo={pics.orchestra} />
          <div>
            <h2>Orchestra „Cununa Transilvană”</h2>
            <p>
              Orchestra profesionistă a Centrului s-⁠a născut în 1957, la Filarmonica de Stat din Cluj. Astăzi
              acompaniază spectacolele din județ, sub bagheta dirijorului Tudor Căucean.
            </p>
            <p className="actions">
              <a className="btn" href="/orchestra">
                Istoria orchestrei
              </a>
              <a className="btn btn-line" href="/radio">
                Ascultă Radio Tradiții Clujene
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap band">
        <h2>Ia parte</h2>
        <ul className="ways">
          <li>
            <h3>
              <a href="/f-de">Concursul de fotografie F-⁠DE</a>
            </h3>
            <p>Concurs național de fotografie-document etnografic, ajuns în 2026 la ediția a XXIII-⁠a.</p>
          </li>
          <li>
            <h3>
              <a href="/educatie">Educație prin cultură</a>
            </h3>
            <p>Ateliere de meșteșuguri, expoziții și cântec tradițional pentru copii și tineri.</p>
          </li>
          <li>
            <h3>
              <a href={`mailto:${EMAIL}`}>Căutăm voluntari</a>
            </h3>
            <p>Centrul caută voluntari. Scrie la adresa de e-⁠mail a instituției.</p>
            <p>
              <Todo>ce fac voluntarii și cum se înscriu</Todo>
            </p>
          </li>
        </ul>
      </section>

      <section className="tint band">
        <div className="wrap contact-strip">
          <Stitch />
          <div>
            <h2>Contact</h2>
            <p>
              {ADDRESS}
              <br />
              <a href={MOBILE.href}>{MOBILE.label}</a>, <a className="break" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
          <a className="btn btn-line" href="/contact">
            Cum ne găsești
          </a>
        </div>
      </section>
    </>
  )
}
