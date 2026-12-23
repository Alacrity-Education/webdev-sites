import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { routes, type Trip } from '@content/routes'
import { Confirm, Gap, Head, OfficePhones, Picture, Published } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Transport local: orar și bilete',
  description: 'Transport local în Călărași și orarul curselor Ali Trans Com spre Ciocănești, Ulmu, Borcea, Jegălia și Fetești, biletul și abonamentul în transportul local.',
}

const Trips = ({ from, to, trips }: { from: string; to: string; trips: Trip[] }) => (
  <table className="trips">
    <caption>{from}{' – '}{to}</caption>
    <thead><tr><th scope="col">Pleacă</th><th scope="col">Ajunge</th></tr></thead>
    <tbody>
      {trips.map((t) => <tr key={t.from}><td>{t.from}</td><td>{t.to}{t.odd && <a href="#nota-ulmu" aria-label="vezi nota">*</a>}</td></tr>)}
    </tbody>
  </table>
)

export default function Page() {
  return (
    <>
      <Head
        title="Transport local"
        lead="Transport local pentru locuitorii din Călărași și curse spre Ciocănești, Ulmu, Borcea, Jegălia și Fetești."
        photo={photos.busRed}
      >
        <p className="buttons"><a className="btn" href="#orar">Orar</a> <a className="btn btn-line" href="#bilete">Bilete</a> <a className="btn btn-line" href="#autogara">Autogara</a></p>
      </Head>

      <section className="wrap section" id="orar">
        <h2>Graficul de circulație, publicat la <Published /></h2>
        <p className="intro">Curse județene și interjudețene, conform licențelor de traseu ale companiei.</p>
        <Confirm>Înainte de drum, confirmați la telefon orele și zilele de circulație: <OfficePhones />.</Confirm>
        {routes.map((r) => (
          <article className="route" id={r.slug} key={r.slug}>
            <h3>{r.town} <span>traseul {r.code}</span></h3>
            <Trips from="Călărași" to={r.town} trips={r.out} />
            <Trips from={r.town} to="Călărași" trips={r.back} />
            {r.back.some((t) => t.odd) && (
              <p className="note" id="nota-ulmu">
                * Ora de sosire: confirmați la telefon.
              </p>
            )}
          </article>
        ))}
      </section>

      <section className="band" id="oras">
        <div className="wrap section">
          <h2>Transportul local din Călărași</h2>
          <div className="two two-photo town">
            <div className="prose">
              <p>Compania are 16 autobuze și <span className="nowrap">4 microbuze</span> cu aer condiționat pentru transportul local (<Published />).</p>
              <p>Mașinile sunt verificate înainte de fiecare cursă, spălate și dezinfectate, și sunt conduse de șoferi cu experiență.</p>
              <Gap>Traseele și orarul din oraș. Până la completare, întrebați la <OfficePhones />.</Gap>
            </div>
            <Picture photo={photos.busRow} />
          </div>
          <div className="two" id="bilete">
            <div>
              <h3>Bilete în transportul local, prețuri publicate la <Published /></h3>
              <Confirm>Confirmați prețul la telefon: <OfficePhones />.</Confirm>
              <dl className="prices">
                <div><dt>Bilet</dt><dd>2 lei</dd></div>
                <div><dt>Abonament</dt><dd>60 lei</dd></div>
              </dl>
            </div>
            <div className="prose">
              <h3>Călătorii gratuite</h3>
              <p>
                Veteranii de război și persoanele strămutate sau deportate pot circula gratuit, pe baza unui tichet care se
                eliberează trimestrial de la casieria Ali Trans.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="autogara">
        <div className="wrap section prose">
          <h2>Autogara</h2>
          <p>Ali Trans Com are autogară proprie.</p>
          <Gap>
            Adresa autogării, programul casieriei, stațiile de pe traseu și zilele de circulație. Până la completare,
            întrebați la <OfficePhones />.
          </Gap>
        </div>
      </section>
    </>
  )
}
