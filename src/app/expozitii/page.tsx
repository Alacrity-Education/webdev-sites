import { ArticleRow, Card, Ext, PageHead } from '@/components/Parts'
import { getArticles, getPhoto } from '@/site/data'
import { CHECKED, OFFICIAL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('expozitii')

export default async function Page() {
  const [wood, benches, village, list] = await Promise.all([getPhoto(9), getPhoto(3), getPhoto(8), getArticles('expozitii')])
  return (
    <>
      <PageHead title="Expoziții" lead="Expoziția în aer liber se vizitează tot anul. Cele din Secția Pavilionară se pot vedea deocamdată în turul virtual." />
      <section className="section wrap">
        <h2>Expoziții permanente</h2>
        <div className="cards cards-3">
          <Card href="/muzeul-satului" img={village} title="Muzeul Satului" note="Case, anexe, porți și instalații din patru zone etnografice" />
          <Card href="/sectia-pavilionara" img={wood} title="Lemnul în comunitățile tradiționale din nordul Transilvaniei" note="De la leagăn la mormânt. Închisă temporar" />
          <Card href="/sectia-pavilionara" img={benches} title="Ceramica – moștenire culturală a municipiului Baia Mare" note="Unelte de olar și vase. Închisă temporar" />
        </div>
      </section>
      <section className="section wrap">
        <h2>Expoziții temporare și itinerante</h2>
        <p className="muted">Cele mai noi zece anunțuri de pe site-ul muzeului. La {CHECKED}, nu era publicată nicio expoziție temporară în desfășurare.</p>
        <div className="rows rows-text">{list.map((a) => <ArticleRow key={a.id} a={a} />)}</div>
        <p className="actions"><Ext className="btn btn-line" href={`${OFFICIAL}/category/expozitii-temporare/`}>Toate expozițiile temporare</Ext></p>
      </section>
    </>
  )
}
