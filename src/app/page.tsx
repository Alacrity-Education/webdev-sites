import { CountyMap } from '@/components/CountyMap'
import { Card, EventFeature, FeesTable, Photo, range } from '@/components/Parts'
import { Today } from '@/components/Today'
import { getEvents, getLocations, getProgram } from '@/site/data'
import { CHECKED, FULL_NAME, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('home')

export default async function Home() {
  const [locations, program, events] = await Promise.all([getLocations(), getProgram(), getEvents()])
  const cula = locations.find((l) => l.slug === 'complexul-muzeal-maldaresti')!.image!
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Opt muzee în județul Vâlcea</h1>
          <p className="lead">{FULL_NAME}: case memoriale, cule, artă, arheologie și un sat întreg în aer liber.</p>
          <Today summer={program.summer} winter={program.winter} />
          <p className="actions"><a className="btn btn-white" href="#muzee">Alegeți un muzeu</a></p>
        </div>
        <figure className="hero-photo">
          <Photo img={cula} eager />
          <figcaption>Cula Greceanu, Măldărești</figcaption>
        </figure>
      </section>

      <section className="section wrap" id="muzee">
        <h2>Muzeele</h2>
        <div className="cards">{locations.map((l) => <Card key={l.slug} l={l} />)}</div>
      </section>

      <section className="section band">
        <div className="wrap">
          <h2>Program și tarife</h2>
          <dl className="hours">
            <div><dt>Vara</dt><dd>{range(program.summer)}</dd></div>
            <div><dt>Iarna</dt><dd>{range(program.winter)}</dd></div>
            <div><dt>Luni</dt><dd>închis</dd></div>
          </dl>
          <FeesTable fees={program.fees} />
          <p className="note">* Preț de persoană, la grupuri de cel puțin 10. Tarife valabile din {program.feesFrom}.</p>
          <p className="actions"><a className="btn" href="/program-tarife">Gratuități, fotografiere, evenimente</a></p>
        </div>
      </section>

      <section className="section wrap">
        <h2>Evenimente</h2>
        <p>La {CHECKED}, muzeul nu avea publicat pe site niciun eveniment viitor. Acestea sunt cele mai recente expoziții anunțate.</p>
        <div className="events">{events.slice(0, 2).map((e) => <EventFeature key={e.id} e={e} />)}</div>
        <p className="actions"><a className="btn btn-line" href="/evenimente">Toate evenimentele</a></p>
      </section>

      <section className="section wrap about" id="istoric">
        <div>
          <h2>Din 1949 până azi</h2>
          <p>Muzeografia vâlceană începe imediat după al Doilea Război Mondial. În 1949–1950 se înființează Muzeul Regional Râmnicu Vâlcea, cu colecții de arheologie, istorie, artă plastică, icoane, carte veche și științe naturale preluate de la Liceul „Lahovari”.</p>
          <p>Prima lui casă a fost clădirea de azi a Muzeului de Artă „Casa Simian”. A devenit Muzeu Raional în 1955 și Muzeu Județean în 1968.</p>
          <p>De atunci, colecțiile au crescut continuu. Astăzi, muzeul cercetează, conservă, restaurează și pune în valoare patrimoniul cultural al județului, în opt unități muzeale și un laborator de restaurare și conservare.</p>
          <p className="actions"><a className="btn btn-line" href="/muzee">Muzeele pe zone</a></p>
        </div>
        <CountyMap locations={locations} />
      </section>
    </>
  )
}
