import { Card, EventRow, Fees, Photo, range } from '@/components/Parts'
import { Today } from '@/components/Today'
import { getEvents, getMonuments, getPhoto, getVisit, ZONES, type Zone } from '@/site/data'
import { CHECKED, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('home')

/** Cardul fiecărei zone arată un monument din ea. */
const FACES: Record<Zone, string> = { chioar: 'casa-hovrila', codru: 'casa-valea-vinului', lapus: 'casa-lapus', 'maramures-istoric': 'casa-petrova' }
/** Monumente datate, de la cel mai vechi la prima poartă pe cinci stâlpi. */
const YEARS = [
  ['biserica-din-chechis-1630', '1630', 'Adusă în Baia Mare în 1939, încă în cult'],
  ['casa-carpinis-1758', '1758', 'Cea mai veche casă din muzeu, cu doar două ferestre'],
  ['casa-scoala-giulesti-1794', '1794', 'Școală de sat, cu pupitre joase și băncuțe'],
  ['casa-borsa-1799', '1799', 'Anul este scris pe ușă: „Popa Gavrilă Timiș”'],
  ['casa-berbesti-1806', '1806', 'Prețul grâului, cioplit cu litere chirilice pe grindă'],
  ['casa-bozanta-mare-1847', '1847', 'Dăruită satului când a ars biserica'],
  ['sura-valea-vinului-1857', '1857', 'Pereți din nuiele împletite, lipite cu pământ'],
  ['poarta-mara-1936', '1936', 'Prima poartă maramureșeană pe cinci stâlpi'],
] as const

export default async function Home() {
  const [monuments, visit, events, hero, pavilion] = await Promise.all([getMonuments(), getVisit(), getEvents(), getPhoto(1), getPhoto(4)])
  const bySlug = (s: string) => {
    const m = monuments.find((x) => x.slug === s)
    if (!m) throw new Error(`Prima pagină: lipsește monumentul "${s}"`)
    return m
  }
  return (
    <>
      <section className="hero">
        <Photo img={hero} eager sizes="(min-width: 900px) 100vw, 150vw" />
        <div className="wrap">
          <div className="hero-box">
            <h1>„Satul satelor”<br />de pe Dealul Florilor</h1>
            <p className="lead">Case, șuri, porți și o biserică de lemn din patru zone ale Maramureșului, în aer liber, la Baia Mare.</p>
            <Today summer={visit.summer} winter={visit.winter} />
            <p className="actions">
              <a className="btn" href="/informatii-utile">Program și tarife</a>
              <a className="btn btn-line" href="/muzeul-satului">Vedeți casele</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2>Muzeul Satului, pe zone etnografice</h2>
        <div className="cards cards-4">
          {(Object.keys(ZONES) as Zone[]).map((z) => (
            <Card key={z} href={`/muzeul-satului#${z}`} img={bySlug(FACES[z]).image} title={ZONES[z]} note={`${monuments.filter((m) => m.zone === z).length} obiective`} />
          ))}
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <h2>Din 1630 până în 1936</h2>
          <div className="cards cards-4">
            {YEARS.map(([slug, year, note]) => (
              <Card key={slug} href={`/muzeul-satului/${slug}`} img={bySlug(slug).image} year={year} title={bySlug(slug).name} note={note} />
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap split">
        <div>
          <h2>Program și tarife</h2>
          <dl className="hours">
            {[visit.summer, visit.winter].map((s) => (
              <div key={s.months}>
                <dt>{s.months}</dt>
                <dd>{range(s.hours)}</dd>
              </div>
            ))}
          </dl>
          <p>{visit.days}, la Muzeul Satului. Clădirea pavilionară este închisă temporar pentru reabilitare.</p>
          <p className="actions"><a className="btn btn-line" href="/informatii-utile">Bilet unic, abonamente, gratuități</a></p>
        </div>
        <Fees fees={visit.fees} caption={`Tarife ${visit.feesYear}, de persoană`} />
      </section>

      <section className="section wrap">
        <h2>Evenimente recente</h2>
        <p className="muted">La {CHECKED}, pe site-ul muzeului nu era anunțat niciun eveniment viitor.</p>
        <div className="events">{events.slice(0, 4).map((e) => <EventRow key={e.id} e={e} />)}</div>
        <p className="actions"><a className="btn btn-line" href="/evenimente">Toate evenimentele din 2026</a></p>
      </section>

      <section className="section wrap split split-photo">
        <figure><Photo img={pavilion} /></figure>
        <div>
          <h2>Secția Pavilionară</h2>
          <p>În fostul Teatru de Vară, peste 500 de metri pătrați despre lemn, „de la leagăn la mormânt”: unelte, interioare țărănești, port popular, podoabe și cruci de la Cimitirul Vesel din Săpânța.</p>
          <p>Până la redeschidere, expoziția se poate vedea în turul virtual.</p>
          <p className="actions">
            <a className="btn" href="/tur-virtual">Tur virtual</a>
            <a className="btn btn-line" href="/sectia-pavilionara">Despre expoziție</a>
          </p>
        </div>
      </section>
    </>
  )
}
