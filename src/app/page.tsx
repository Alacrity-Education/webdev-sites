import { PHONE, PHONE_OFFICE, PHONE_TOURS, STREET, TOWN, official } from '@content/company'
import { hero, both } from '@content/photos'
import { TIMETABLE_DATE, routes } from '@content/routes'
import { tours } from '@content/tours'
import { CallButton, Mail, Picture, Source, Stops, Tel } from '@/components/Bits'

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-row">
          <div className="hero-text">
            <h1>Excursii și microbuze din Râmnicu Vâlcea</h1>
            <p className="lead">Călătorește cu stil pe Transfăgărășan, pe Transalpina și la mănăstirile din Vâlcea sau închiriază un microbuz pentru grupul tău.</p>
            <p className="buttons"><a className="btn" href="/excursii">Vezi excursiile</a> <a className="btn btn-line" href="/inchirieri">Închiriază un microbuz</a></p>
          </div>
          <Picture photo={hero} eager className="hero-photo" />
        </div>
      </div>

      <section className="wrap section">
        <h2>Cinci trasee de excursie</h2>
        <ul className="tour-cards">
          {tours.map((t) => (
            <li key={t.slug}>
              <Picture photo={t.photo} />
              <div>
                <h3><a href={`/excursii#${t.slug}`}>{t.name}</a></h3>
                <p>{t.short}</p>
              </div>
            </li>
          ))}
        </ul>
        <p>Datele, prețurile și locul plecării le afli la telefon: <Tel n={PHONE_TOURS} />.</p>
        <Source page={official.tours} />
      </section>

      <section className="band">
        <div className="wrap section split">
          <Picture photo={both} className="photo" />
          <div className="prose">
            <h2>Microbuze de închiriat</h2>
            <p>Microbuze Mercedes de 20 de locuri, cu aer condiționat, pentru nunți, botezuri și alte curse organizate.</p>
            <p className="buttons"><CallButton n={PHONE} /> <a className="btn btn-line" href="/inchirieri">Detalii și fotografii</a></p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Curse regulate spre comuna Stoilești</h2>
        <div className="split">
          {routes.map((r) => <Stops key={r.slug} stops={r.stops.map((s) => s.replace(/ \(.*/, ''))} label={`Traseul ${r.name}`} />)}
        </div>
        <p className="warn"><strong>Sună înainte de a pleca la drum: <Tel n={PHONE} />.</strong> Orarul publicat este cel din {TIMETABLE_DATE} și se poate să se fi schimbat.</p>
        <p><a className="btn btn-line" href="/curse">Orarul din {TIMETABLE_DATE}</a></p>
      </section>

      <section className="band">
        <div className="wrap section split">
          <div className="prose">
            <h2>Despre Viltrans</h2>
            <p>Transportăm persoane de peste 20 de ani, în țară și în străinătate: curse regulate în județul Vâlcea și curse turistice.</p>
            <p>Deplasările sunt pregătite cu grijă de o echipă cu energie, voie bună și, mai ales, profesionalism.</p>
          </div>
          <div className="prose">
            <h2>Unde ne găsești</h2>
            <p>{STREET}<br />{TOWN}</p>
            <p>Informații generale: <Tel n={PHONE_OFFICE} /><br /><Mail /></p>
            <p><a href="/contact">Toate datele de contact</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
