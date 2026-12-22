import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { routes, type Trip } from '@content/routes'
import { Gap, Head, OfficePhones, Picture, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Transport local: orar și bilete',
  description: 'Transport local în Călărași și orarul curselor Ali Trans Com spre Ciocănești, Ulmu, Borcea, Jegălia și Fetești, prețul biletului și al abonamentului.',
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
        <h2>Graficul de circulație</h2>
        <p className="intro">Curse județene și interjudețene, conform licențelor de traseu ale companiei.</p>
        <Source page="transport_local.html">
          Zilele de circulație nu sunt publicate. Întrebați înainte de drum la <OfficePhones />.
        </Source>
        {routes.map((r) => (
          <article className="route" id={r.slug} key={r.slug}>
            <h3>{r.town} <span>traseul {r.code}</span></h3>
            <Trips from="Călărași" to={r.town} trips={r.out} />
            <Trips from={r.town} to="Călărași" trips={r.back} />
            {r.back.some((t) => t.odd) && (
              <p className="note" id="nota-ulmu">
                * Ora este cea publicată, dar drumul ar dura <span className="nowrap">3 ore</span> și 30 de minute, față de <span className="nowrap">1 oră</span> și 20 de minute la
                celelalte curse. Verificați la <OfficePhones />.
              </p>
            )}
          </article>
        ))}
      </section>

      <section className="band" id="bilete">
        <div className="wrap section two">
          <div>
            <h2>Bilete</h2>
            <dl className="prices">
              <div><dt>Bilet</dt><dd>2 lei</dd></div>
              <div><dt>Abonament</dt><dd>60 lei</dd></div>
            </dl>
            <Source page="transport_local.html">
              Site-ul oficial nu spune pentru ce trasee și ce perioadă sunt aceste prețuri. Întrebați înainte la <OfficePhones />.
            </Source>
          </div>
          <div className="prose">
            <h2>Călătorii gratuite</h2>
            <p>
              Veteranii de război și persoanele strămutate sau deportate pot circula gratuit, pe baza unui tichet care se
              eliberează trimestrial de la casieria Ali Trans.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section two two-photo">
        <div className="prose">
          <h2>Transportul local din Călărași</h2>
          <p>Compania anunță 16 autobuze și <span className="nowrap">4 microbuze</span> cu aer condiționat pentru transportul local.</p>
          <p>Mașinile sunt verificate înainte de fiecare cursă, spălate și dezinfectate, și sunt conduse de șoferi cu experiență.</p>
          <Source page="transport_local.html" />
          <Gap>Traseele și orarul din oraș nu sunt publicate pe site-ul oficial. Întrebați la <OfficePhones />.</Gap>
        </div>
        <Picture photo={photos.busRow} />
      </section>

      <section className="band" id="autogara">
        <div className="wrap section prose">
          <h2>Autogara</h2>
          <p>Ali Trans Com are autogară proprie.</p>
          <Gap>
            Adresa autogării, programul casieriei, stațiile de pe traseu și zilele de circulație nu sunt publicate pe
            site-ul oficial. Întrebați la <OfficePhones />.
          </Gap>
        </div>
      </section>
    </>
  )
}
