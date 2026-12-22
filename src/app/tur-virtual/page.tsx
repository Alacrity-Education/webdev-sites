import { Card, PageHead } from '@/components/Parts'
import { getTours } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('tur-virtual')

export default async function Page() {
  const tours = await getTours()
  return (
    <>
      <PageHead title="Tur virtual" lead="Patru gospodării, biserica de lemn și Secția Pavilionară, văzute de acasă. Tururile se deschid pe site-ul muzeului." />
      <section className="section wrap">
        <h2 className="sr">Tururi</h2>
        <div className="cards cards-3">{tours.map((t) => <Card key={t.url} href={t.url} img={t.image} title={t.title} note={t.note} external />)}</div>
      </section>
    </>
  )
}
