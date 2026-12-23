import { clients, MOBILE, PHONE, truckPhoto } from '@content/company'
import { Gap, Phones, Tel } from '@/components/Bits'
import { Fleet } from '@/components/Fleet'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Transport de marfă, intern și internațional</h1>
          <p className="lead">Opris Trans, din Satu Mare. Grupaj sau camion complet, ADR și agabaritice.</p>
          <p className="buttons">
            <a className="btn btn-white" href="/cerere-oferta">Cere ofertă</a>
            <span className="hero-phones">sau sunați la <Tel n={PHONE} />, <Tel n={MOBILE} /></span>
          </p>
          <h2 id="parc-auto">Mașinile noastre</h2>
          <Fleet />
          <p className="hero-note">Desene orientative. Confirmați la telefon mașina potrivită și disponibilitatea ei.</p>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Ce facem</h2>
        <div>
          <ul className="lines">
            <li><strong>Transport intern și internațional</strong><span>în regim de grupaj și complet</span></li>
            <li><strong>Transporturi speciale</strong><span>ADR și agabaritice</span></li>
            <li><strong>Depozitare și manipulare</strong></li>
          </ul>
          <p className="buttons"><a className="btn" href="/servicii">Vezi serviciile</a></p>
        </div>
      </section>

      <section className="tint">
        <div className="wrap about">
          <img src={truckPhoto.url} width={truckPhoto.width} height={truckPhoto.height} alt={truckPhoto.alt} loading="lazy" />
          <div className="prose section">
            <h2>Despre noi</h2>
            <p>
              Opris Trans S.R.L. a fost înființată în 2001 în Medieșu Aurit, județul Satu Mare, și se ocupă cu servicii de
              transport de marfă.
            </p>
            <p>
              Toți angajații Opris Trans au atestat profesional de transport marfă, pentru ca marfa dumneavoastră să ajungă
              în cel mai scurt timp la destinație și în condiții de maximă siguranță.
            </p>
            <p>Punctele noastre forte sunt promptitudinea, seriozitatea, flexibilitatea, punctualitatea și profesionalismul.</p>
            <h3>Printre clienții noștri</h3>
            <ul className="clients">{clients.map((c) => <li key={c}>{c}</li>)}</ul>
            <Gap>fotografii cu mașinile și cu echipa firmei.</Gap>
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Vorbiți cu noi</h2>
        <Phones />
      </section>
    </>
  )
}
