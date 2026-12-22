import { Card, Ext, PageHead, Photo } from '@/components/Parts'
import { getPhoto } from '@/site/data'
import { COUNCIL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('despre-noi')

const HISTORY = [
  ['1899', 'Intelectuali din oraș înființează Asociația Muzeală Băimăreană. Obiectele donate de membri formează primele colecții.'],
  ['1950', 'Activitatea muzeală, întreruptă de al Doilea Război Mondial, este reluată, cu accent pe secția de istorie.'],
  ['1964', 'Se aprobă înființarea secției de etnografie și artă populară. Urmează campanii de achiziții conduse de etnograful Tancred Bănățeanu.'],
  ['1978', 'La 1 iulie se deschide expoziția pavilionară, în clădirea reparată a Teatrului de Vară. Scena și amfiteatrul de aproximativ 800 de locuri sunt păstrate.'],
  ['1985', 'La 15 august se inaugurează Muzeul Satului. Avea atunci 12 hectare; astăzi are 6.'],
  ['2007', 'Se inaugurează noua expoziție de bază, „Lemnul în comunitățile tradiționale – de la leagăn la mormânt”.'],
  ['2013', 'Se deschide expoziția „Ceramica – moștenire culturală a municipiului Baia Mare”.'],
]
const NEAR = [
  ['Ansamblul sculptural Vida Gheza', '12 coloane cu figuri de maramureșeni și măști din mitologia locală, în fața Secției Pavilionare. Evocă masacrul din 14 octombrie 1944, în care trupele horthyste aflate în retragere au ucis 42 de localnici, români și evrei.'],
  ['Câmpul Tineretului și Parcul Regina Maria', 'Spații verzi, bune pentru plimbări lungi.'],
  ['Monumentul Ostașului Român', 'Ridicat în memoria eroilor căzuți în al Doilea Război Mondial.'],
  ['Centrul Istoric', 'La doar 5 minute de muzeu: Piața Cetății, Turnul Ștefan, Muzeul Județean de Istorie și Arheologie, Centrul Artistic Baia Mare și Teatrul Municipal.'],
]

export default async function Page() {
  const [village, pavilion, aerial] = await Promise.all([getPhoto(6), getPhoto(3), getPhoto(2)])
  return (
    <>
      <PageHead title="Despre noi" lead="Un muzeu în două locuri, pe Dealul Florilor din Baia Mare, aproape de Centrul Istoric." />
      <section className="section wrap split split-photo">
        <figure><Photo img={aerial} eager /></figure>
        <div>
          <h2>Muzeul</h2>
          <p>Muzeul Județean de Etnografie și Artă Populară Maramureș este o instituție publică de cultură aflată în subordinea <Ext href={COUNCIL}>Consiliului Județean Maramureș</Ext>.</p>
          <p>Are două locații: Muzeul Satului, în aer liber, și Secția Pavilionară, în clădirea fostului Teatru de Vară al orașului.</p>
        </div>
      </section>
      <section className="section wrap">
        <h2 className="sr">Cele două locații</h2>
        <div className="cards cards-2">
          <Card href="/muzeul-satului" img={village} title="Muzeul Satului" note="Case, anexe, porți și instalații tehnice în aer liber" />
          <Card href="/sectia-pavilionara" img={pavilion} title="Secția Pavilionară" note="Expoziția de bază și ceramica de Baia Mare. Închisă temporar" />
        </div>
      </section>
      <section className="section band" id="istoric">
        <div className="wrap">
          <h2>Scurt istoric</h2>
          <dl className="years">
            {HISTORY.map(([y, t]) => <div key={y}><dt>{y}</dt><dd>{t}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="section wrap" id="in-apropiere">
        <h2>În apropiere</h2>
        <dl className="near">
          {NEAR.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}
        </dl>
      </section>
    </>
  )
}
