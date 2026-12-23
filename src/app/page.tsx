import { CarZone, Forecourt } from '@/components/Drawings'
import { StreetMap } from '@/components/StreetMap'
import { CallButton, Card } from '@/components/ui'
import { company, wash } from '@/lib/data'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta(
  '/',
  'Carburanți, spălătorie auto și magazin în Galați',
  'Stație de carburanți pe Drumul de Centură din Galați, cu spălătorie auto, magazin, vulcanizare, spălare de covoare și polish auto. Telefon 0236 432 280.',
)

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Carburanți, spălătorie și magazin în Galați</h1>
            <p className="lead">Pentru autoturisme, autoutilitare și camioane, pe Drumul de Centură.</p>
            <p className="actions">
              <CallButton />
              <a className="button button-line" href="/spalatorie">Ce spălăm</a>
            </p>
          </div>
          <Forecourt />
        </div>
        <div className="road" />
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Spălătoria auto</h2>
          <p>Aceeași mașină, șase servicii. Partea colorată în albastru este cea pe care o curățăm.</p>
        </div>
        <ul className="zones">
          {wash.map((w) => (
            <li key={w.id}>
              <CarZone zone={w.id} />
              <h3><a href={`/spalatorie#${w.id}`}>{w.name}</a></h3>
              <p>{w.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>Carburanți, magazin și alte servicii</h2>
          <div className="cards cards-4">
            <Card icon="car" title="Stație carburanți" href="/statie-carburanti">Carburanți pentru toate tipurile de autoturisme, autoutilitare și camioane.</Card>
            <Card icon="oil" title="Comercializare produse" href="/comercializare-produse">Uleiuri, aditivi și accesorii auto, produse alimentare și nealimentare.</Card>
            <Card icon="tyre" title="Vulcanizare" href="/spalatorie#vulcanizare">Sunați înainte, ca să aflați dacă puteți veni imediat.</Card>
            <Card icon="carpet" title="Spălare covoare" href="/spalatorie#covoare">Spălare profesională, cu uscare rapidă prin centrifugare.</Card>
          </div>
        </div>
      </section>

      <section className="wrap section visit">
        <StreetMap />
        <div>
          <h2>Unde ne găsiți</h2>
          <dl className="facts">
            <div><dt>Adresă</dt><dd>{company.workPoint}, {company.city}</dd></div>
            <div><dt>Telefon</dt><dd><a href={company.phone.href}>{company.phone.label}</a></dd></div>
            <div><dt>Program și prețuri</dt><dd><span className="todo">De completat</span> Sunați înainte să porniți.</dd></div>
          </dl>
          <p><a href="/contact">Toate datele de contact</a></p>
        </div>
      </section>

      <section className="wrap section about">
        <h2>Despre noi</h2>
        <div className="prose">
          <p>{company.legalName} a fost înființată în anul 1999, în Galați, cu capital privat integral. Activitatea principală este comercializarea carburanților solizi, lichizi, gazoși și a produselor derivate.</p>
          <p>Pe lângă carburanți, vindem produse alimentare și nealimentare de larg consum și o gamă variată de uleiuri, aditivi și accesorii auto.</p>
          <p>Marca MEDIA TRANS a fost înregistrată la OSIM pe 10 februarie 2011, cu certificatul nr.{' '}114766.</p>
        </div>
      </section>
    </>
  )
}
