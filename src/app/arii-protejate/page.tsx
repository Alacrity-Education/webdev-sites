import { Card, Docs, PageHead } from '@/components/Parts'
import { getDocuments, getTopics } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('arii-protejate')

export default async function Page() {
  const [arii, docs] = await Promise.all([getTopics('arii'), getDocuments()])
  return (
    <>
      <PageHead title="Arii protejate" lead="Trei monumente ale naturii, în custodia muzeului din mai 2016." />
      <section className="section wrap">
        <h2 className="sr">Cele trei arii</h2>
        <div className="cards cards-3">{arii.map((a) => <Card key={a.slug} href={`/arii-protejate/${a.slug}`} img={a.image} title={a.title} note={a.lead} />)}</div>
      </section>
      <section className="section band" id="planuri">
        <div className="wrap split">
          <h2>Planuri de management</h2>
          <div>
            <h3>Coloanele de la Limpedea</h3>
            <Docs docs={docs.management.limpedea} />
            <h3>Rozeta de piatră Ilba</h3>
            <Docs docs={docs.management.ilba} />
          </div>
        </div>
      </section>
    </>
  )
}
