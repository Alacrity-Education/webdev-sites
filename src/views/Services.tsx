import { Gap, PageHead, Picture, RORO } from '@/components/Bits'
import { Quote } from '@/components/Quote'
import type { Lang } from '@/site/pages'

export function Services({ l }: { l: Lang }) {
  const ro = l === 'ro'
  return (
    <>
      <PageHead title={ro ? 'Servicii' : 'Services'} lead={ro ? 'Preluăm vehiculele la navă, la tren sau la camion și le pregătim pentru expediere.' : 'We take over vehicles from ships, trains or trucks and prepare them for dispatch.'} />
      <div className="wrap tail split">
        <section>
          <h2>{ro ? 'Operare și stocare' : 'Handling and storage'}</h2>
          <ul className="list">
            {(ro ? [
              `Încărcare și descărcare de nave ${RORO}`,
              'Recepție și inspecție de autovehicule, după cerințele și manualele de calitate ale clientului',
              'Stocare de autovehicule, după cerințele clientului',
              'Manipulare de autovehicule',
              'Încărcare și descărcare de garnituri de tren',
              'Repartizare pe dealeri, pentru expedierea vehiculelor la destinație',
            ] : [
              `Loading and unloading of ${RORO} ships`,
              'Vehicle reception and inspection, according to the client’s requirements and quality manuals',
              'Vehicle storage, according to the client’s requirements',
              'Vehicle handling',
              'Loading and unloading of trains',
              'Dealer split operations, for dispatching vehicles to their destination',
            ]).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>
        <Picture name="pe-rampa" l={l} sizes="(max-width: 900px) 92vw, 46vw" eager />
      </div>
      <section className="band">
        <div className="wrap section three">
          <div>
            <h2>{ro ? 'Stocuri și rapoarte' : 'Stock and reports'}</h2>
            <p>{ro ? 'Gestiunea stocurilor este informatizată, pentru ca fiecare vehicul să plece corect spre destinația stabilită de client. Facem și rapoartele cerute de client.' : 'Stock is managed by computer, so that each vehicle is shipped correctly to the destination set by the client. We also prepare the reports clients ask for.'}</p>
          </div>
          <div>
            <h2>{ro ? 'La cererea clientului' : 'At the client’s request'}</h2>
            <p>{ro ? 'Spălare, lustruire cu ceară, aplicare de protecții din plastic și reparații minore. Întrebați înainte dacă sunt disponibile.' : 'Washing, waxing, plastic protection and minor repairs. Please ask first whether they are available.'}</p>
          </div>
          <div id="ferryboat">
            <h2>Ferryboat</h2>
            <Gap l={l}>{ro ? 'Descrierea serviciului, cursele și condițiile.' : 'Description of the service, crossings and conditions.'}</Gap>
          </div>
        </div>
      </section>
      <Quote l={l} />
    </>
  )
}
