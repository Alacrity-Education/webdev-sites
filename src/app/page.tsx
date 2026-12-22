import { LANDLINE, MAP, MOBILE, READ } from '@content/company'
import { photos } from '@content/photos'
import { routes } from '@content/routes'
import { Booking, CallButton, DaysGap, Mail, Picture, Tel } from '@/components/Bits'
import { Finder } from '@/components/Finder'

export default function Home() {
  return (
    <>
      <Finder
        title="Autogara Romdantrans, Bârlad"
        intro={<p>Orarele celor {routes.length} trasee, citite pe site-ul oficial la {READ}.</p>}
        photo={<Picture photo={photos.p1} sizes="(max-width: 900px) 100vw, 60vw" eager />}
        note={<DaysGap />}
      />
      <section className="band">
        <div className="wrap section two">
          <div>
            <h2>Rezervări</h2>
            <Booking />
          </div>
          <div>
            <h2>Autogara</h2>
            <p>Bârlad, lângă Gara CFR.<br /><a href={MAP}>Vezi punctul pe Google Maps</a></p>
            <p>Dispecerat: <Tel n={LANDLINE} />, <Tel n={MOBILE} /><br /><Mail /></p>
          </div>
        </div>
      </section>
      <section className="wrap section hire">
        <Picture photo={photos.p21} sizes="100vw" />
        <div>
          <h2>Închirieri de microbuze și autocare</h2>
          <p>Pentru excursii în țară și în străinătate și pentru evenimente private: mașini de la 8 la 53 de locuri.</p>
          <p className="buttons"><CallButton /> <a className="btn btn-line" href="/inchirieri-autocare#masini">Mașini și dotări</a></p>
        </div>
      </section>
    </>
  )
}
