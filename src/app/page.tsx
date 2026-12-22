import { FACEBOOK, ITP, ITP_EMAIL, LEGAL, MAP, OFFICE, PAGE_DATE, READ, STREET, TAXI, TOWN } from '@content/company'
import { photos } from '@content/photos'
import { routes } from '@content/routes'
import { Gap, Head, Mail, OfficePhones, Picture, Source, Tel } from '@/components/Bits'

const cards = [
  { href: '/autocare', title: 'Autocare', photo: photos.coaches, text: 'Pentru excursii școlare, competiții sportive, nunți, petreceri de firmă și circuite. Autocare MAN de 35 până la 50 de locuri și microbuze de 19 locuri.' },
  { href: '/itp', title: 'ITP', photo: photos.itp, text: 'Stație autorizată RAR. Programările se fac la telefon, iar inspecția durează, în medie, 30 de minute.' },
  { href: '/transport-marfuri', title: 'Transport mărfuri', photo: photos.truckGreen, text: '13 camioane MAN și 15 remorci, cu bene și prelate, urmărite prin GPS.' },
]

export default function Home() {
  return (
    <>
      <Head
        className="head-home"
        title="Autobuze, autocare și taxi la Călărași"
        lead="Ali Trans Com face transport intern și internațional de persoane. Are și stație ITP și camioane pentru marfă."
        photo={photos.coach}
      >
        <p className="buttons"><a className="btn" href="#orar">Vezi orarul</a> <a className="btn btn-line" href="/autocare">Închiriază un autocar</a></p>
      </Head>

      <section className="phones" aria-label="Telefoane">
        <div className="phone phone-taxi"><h2>Dispecerat taxi</h2><p><Tel n={TAXI} /></p></div>
        <div className="phone"><h2>Programări ITP</h2><p><Tel n={ITP} /></p></div>
        <div className="phone"><h2>Sediul central</h2><p><Tel n={OFFICE[0]} /></p></div>
      </section>

      <section className="wrap section" id="orar">
        <h2>Plecări din Călărași</h2>
        <ul className="departures">
          {routes.map((r) => (
            <li key={r.slug}>
              <a href={`/transport-local#${r.slug}`}>{r.town}</a>
              <ul>{r.out.map((t) => <li key={t.from}>{t.from}</li>)}</ul>
            </li>
          ))}
        </ul>
        <p className="buttons"><a className="btn" href="/transport-local">Sosiri și curse de întoarcere</a></p>
        <Source page="transport_local.html">
          Zilele de circulație nu sunt publicate. Întrebați înainte de drum la <OfficePhones />.
        </Source>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2>Servicii</h2>
          <div className="cards">
            {cards.map((c) => (
              <a className="card" key={c.href} href={c.href}>
                <Picture photo={c.photo} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </a>
            ))}
          </div>
          <p className="source">
            Cifrele sunt de pe paginile acestor servicii de pe alitrans.ro, datate <span className="nowrap">{PAGE_DATE}</span>,
            citite la <span className="nowrap">{READ}</span>.
          </p>
        </div>
      </section>

      <section className="wrap section two">
        <div className="prose">
          <h2>Despre companie</h2>
          <p>
            {LEGAL} este o societate cu capital privat. Are autocare de mai multe tipuri și capacități, autogară proprie,
            dispecerat auto, șoferi cu experiență și coordonatori de transport.
          </p>
          <p>În timp, compania și-a extins activitatea la transportul local, taxi și transportul de marfă.</p>
        </div>
        <div>
          <dl className="figures">
            <div><dt>călători pe an, pe toate destinațiile</dt><dd>peste 1.130.000</dd></div>
            <div><dt>de experiență în transportul de persoane</dt><dd>peste 18 ani</dd></div>
          </dl>
          <Source page="index.html">Cifre publicate de companie.</Source>
        </div>
      </section>

      <section className="band" id="contact">
        <div className="wrap section contact">
          <Picture photo={photos.building} />
          <div className="prose">
            <h2>Contact</h2>
            <p><strong>Sediul central</strong><br />{STREET}, {TOWN}<br /><a href={MAP}>Caută strada pe Google Maps</a></p>
            <dl className="lines">
              <div><dt>Telefon / fax</dt><dd><Tel n={OFFICE[0]} /><br /><Tel n={OFFICE[1]} /></dd></div>
              <div><dt>E-mail</dt><dd><Mail /></dd></div>
              <div><dt>Dispecerat taxi</dt><dd><Tel n={TAXI} /></dd></div>
              <div><dt>Programări ITP</dt><dd><Tel n={ITP} /><br /><Mail to={ITP_EMAIL} /></dd></div>
              <div><dt>Facebook</dt><dd><a href={FACEBOOK}>pagina Ali Trans Com</a></dd></div>
            </dl>
            <p><strong>Sugestii și reclamații:</strong> la telefon sau pe e-mail, la <Mail />.</p>
            <Gap>Programul de lucru al sediului și al dispeceratului nu este publicat pe site-ul oficial.</Gap>
          </div>
        </div>
      </section>
    </>
  )
}
