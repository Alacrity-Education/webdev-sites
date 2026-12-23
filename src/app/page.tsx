import { LANDLINE, offerHref, PHONE } from '@content/company'
import { Mail, Tel } from '@/components/Bits'
import { Hero } from '@/components/Hero'

export default function Home() {
  return (
    <>
      <Hero />

      <section className="band">
        <div className="wrap section">
          <h2>Unde ajung camioanele noastre</h2>
          <dl className="reach">
            <div><dt>În țară</dt><dd>Livrări oriunde în țară, la timp.</dd></div>
            <div><dt>În Europa</dt><dd>Transportăm mărfuri în principal în Europa.</dd></div>
          </dl>
          <p className="farther">Camioanele noastre au ajuns și ajung pe alte continente. Întrebați pentru destinații din afara Europei.</p>
        </div>
      </section>

      <section className="wrap section about">
        <div className="stack">
          <h2>Contactați-ne</h2>
          <p className="big"><Tel n={PHONE} /></p>
          <p>Telefon fix: <Tel n={LANDLINE} /><br />E-mail: <Mail /></p>
          <p className="buttons"><a className="btn" href={offerHref()}>Cereți o ofertă pe e-mail</a><a className="btn btn-line" href="/contact">Date de contact</a></p>
        </div>
        <div className="stack">
          <h2>O companie care nu dezamăgește</h2>
          <p className="lead">Clienții noștri o știu, noi ne respectăm întotdeauna promisiunile. Transporturile noastre ajung întotdeauna la timp, fără compromis, cu costuri convenabile.</p>
          <p>Compania noastră se axează în general pe transportul de mărfuri generale. Efectuăm și transporturi de utilaje agricole, de autovehicule sau transporturi specializate în construcții sau diferite domenii.</p>
          <p className="more"><a href="/servicii">Vedeți serviciile</a></p>
        </div>
      </section>
    </>
  )
}
