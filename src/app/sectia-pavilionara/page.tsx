import { Ext, Missing, PageHead, Photo, tel } from '@/components/Parts'
import { getPhoto, getTours } from '@/site/data'
import { pageMeta, PHONE } from '@/site/meta'

export const generateMetadata = () => pageMeta('sectia-pavilionara')

export default async function Page() {
  const [front, tools, posts, benches, tours] = await Promise.all([getPhoto(4), getPhoto(11), getPhoto(12), getPhoto(13), getTours()])
  const tour = tours.find((t) => t.title === 'Secția Pavilionară')!
  return (
    <>
      <PageHead title="Secția Pavilionară" lead="Peste 500 de metri pătrați în clădirea fostului Teatru de Vară: patru săli despre lemn, ceramică și viața de la sat." />
      <section className="section wrap split split-photo">
        <figure><Photo img={front} eager /></figure>
        <div>
          <h2>Închisă pentru reabilitare</h2>
          <p>Pagina oficială anunță că Clădirea Pavilionară este închisă din cauza lucrărilor de reabilitare. Concertul de colinde din 21 decembrie 2026 a fost anunțat totuși aici, așa că sunați înainte de vizită: <a href={tel(PHONE)}>{PHONE}</a>.</p>
          <p>Expoziția se poate vedea oricând în turul virtual.</p>
          <p className="actions"><Ext className="btn" href={tour.url}>Tur virtual</Ext></p>
        </div>
      </section>
      <section className="section band">
        <div className="wrap">
          <h2>De la leagăn la mormânt</h2>
          <div className="prose">
            <p>Expoziția de bază, „Lemnul în comunitatea tradițională din nordul Transilvaniei – de la leagăn la mormânt”, ocupă două săli. Arată etapele prelucrării lemnului, unelte de zi cu zi, interioare țărănești, port popular, podoabe, textile, obiecte de cult și ceramică din cele patru zone etnografice ale județului.</p>
          </div>
          <dl className="near">
            <div><dt>Nașterea</dt><dd>Un leagăn de lemn cu motivul șarpelui, care în cultura tradițională ocrotește familia și gospodăria.</dd></div>
            <div><dt>Căsătoria</dt><dd>Costumele românilor din cele patru zone și ale ucrainenilor, maghiarilor, huțulilor și țipțerilor.</dd></div>
            <div><dt>Moartea</dt><dd>Călătoria spre altă lume, prin câteva cruci vechi de la Cimitirul Vesel din Săpânța.</dd></div>
          </dl>
          <div className="steps">
            <figure><Photo img={tools} /></figure>
            <figure><Photo img={benches} /></figure>
            <figure><Photo img={posts} /></figure>
          </div>
        </div>
      </section>
      <section className="section wrap split">
        <div>
          <h2>Ceramica de Baia Mare</h2>
          <p>La etaj, din 2013, expoziția „Ceramica – moștenire culturală a municipiului Baia Mare” arată uneltele olarilor: roata, uneltele de modelat și decorat, sigiliile de breaslă, apoi vasele făcute cu ele.</p>
          <p>Alături sunt vase din atelierele de olărit care duc tradiția mai departe.</p>
          <p>Altă sală este rezervată expozițiilor temporare. <a href="/expozitii">Vedeți expozițiile</a></p>
        </div>
        <Missing>
          <ul>
            <li>Fotografii din expoziția de ceramică.</li>
            <li>Data redeschiderii clădirii.</li>
          </ul>
        </Missing>
      </section>
    </>
  )
}
