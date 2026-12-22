import { BarTable, Card, EventRow, Ext, Fees, Hex, Photo, range, SpecimenCard } from '@/components/Parts'
import { SpecialHours, Today } from '@/components/Today'
import { getEvents, getPermanent, getPhoto, getSpecimens, getTopics, getVisit } from '@/site/data'
import { CHECKED, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('home')

/** Eșantioanele de pe prima pagină, după numărul din galerie. */
const PICKS = [3, 12, 54, 8, 2, 65, 36, 82]

export default async function Home() {
  const [hero, specimens, permanent, visit, events, arii] = await Promise.all([
    getPhoto(1), getSpecimens(), getPermanent(), getVisit(), getEvents(), getTopics('arii'),
  ])
  const picks = PICKS.map((n) => specimens.items.find((s) => s.n === n)!)
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Muzeul florilor de mină</h1>
          <p className="lead">Peste 1.000 de cristale, minereuri, roci și fosile din zona Baia Mare și din nord-vestul României, în expoziția permanentă.</p>
          <Today hours={visit.hours} />
          <p className="actions">
            <a className="btn" href="/program-si-tarife">Program și tarife</a>
            <a className="btn btn-line" href="/expozitia-permanenta">Ce vedeți în muzeu</a>
          </p>
        </div>
        <figure>
          <Photo img={hero} eager sizes="(min-width: 900px) 60vw, 100vw" />
          <figcaption>Baritină roșie cu sferosiderit, mina Baia Sprie, 10 × 7 × 4 cm</figcaption>
        </figure>
      </section>

      <section className="section wrap">
        <h2>Din minele Maramureșului și din împrejurimi</h2>
        <div className="cards cards-4">
          {picks.map((s) => <SpecimenCard key={s.n} s={s} href={`/galerie?mineral=${encodeURIComponent(s.minerals[0]!)}`} />)}
        </div>
        <p className="actions"><a className="btn btn-line" href="/galerie">Toate cele {specimens.items.length} de fotografii</a></p>
      </section>

      <section className="section band">
        <div className="wrap split">
          <div>
            <h2>Expoziția permanentă</h2>
            <p>Parterul explică, vitrină cu vitrină, cum s-au format mineralele zonei. La etaj sunt florile de mină, în patru vitrine mari cu formă de hexagon.</p>
            <ol className="rooms">
              {permanent.sections.map((r) => (
                <li key={r.id}>
                  <a href={`/expozitia-permanenta#${r.id}`}>
                    <Hex>{r.range}</Hex>
                    <span><strong>{r.title}</strong>{r.floor === 'Etaj' ? 'La etaj' : `La parter, vitrinele ${r.range}`}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <figure><Photo img={permanent.sections[3]!.image} /><figcaption>Vitrină cu flori de mină, la etaj</figcaption></figure>
        </div>
      </section>

      <section className="section wrap split">
        <div>
          <h2>Program și tarife</h2>
          <p className="big-hours">{range(['09:00', '17:00'])}</p>
          <p>De marți până duminică. Ultima intrare la 16:30. Lunea este închis.</p>
          <SpecialHours hours={visit.hours} until={visit.hours.special.until} />
        </div>
        <div>
          <Fees fees={visit.fees} caption="Bilet de intrare" />
          <p>Persoanele cu dizabilități și însoțitorii lor intră gratuit.</p>
          <p className="actions">
            <Ext className="btn" href={visit.tickets}>Bilete online</Ext>
            <a className="btn btn-line" href="/program-si-tarife#gratuit">Ghidaj, taxe foto, gratuități</a>
          </p>
        </div>
      </section>

      <section className="section wrap">
        <h2>Evenimente recente</h2>
        <p className="muted">La {CHECKED}, pe site-ul muzeului nu era anunțat niciun eveniment viitor.</p>
        <div className="events">{events.slice(0, 4).map((e) => <EventRow key={e.id} e={e} />)}</div>
        <p className="actions"><a className="btn btn-line" href="/evenimente">Mai multe evenimente din 2026</a></p>
      </section>

      <section className="section band">
        <div className="wrap split">
          <div>
            <h2>Colecțiile muzeului</h2>
            <p>În 2021, muzeul avea 20.914 piese, împreună cu colecția didactică. Au pornit de la 1.502 eșantioane neinventariate, aflate de mulți ani într-o magazie.</p>
            <p className="actions"><a className="btn btn-line" href="/colectii">Despre colecții</a></p>
          </div>
          <BarTable
            bars={{ caption: 'Piese pe colecții, la 1 ianuarie 2016', unit: '', rows: [['Minerale', 16985], ['Fosile', 2405], ['Minereuri', 569], ['Roci', 435]] }}
            hrefs={{ Minerale: '/colectii/minerale', Fosile: '/colectii/fosile', Minereuri: '/colectii/minereuri', Roci: '/colectii/roci' }}
          />
        </div>
      </section>

      <section className="section wrap">
        <h2>Arii protejate în grija muzeului</h2>
        <div className="cards cards-3">
          {arii.map((a) => <Card key={a.slug} href={`/arii-protejate/${a.slug}`} img={a.image} title={a.title} note={a.lead} />)}
        </div>
      </section>
    </>
  )
}
