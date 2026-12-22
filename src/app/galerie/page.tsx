import { Gallery } from '@/components/Gallery'
import { Ext, PageHead } from '@/components/Parts'
import { getSpecimens } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('galerie')

export default async function Page() {
  const { items, source } = await getSpecimens()
  return (
    <>
      <PageHead title="Galerie foto" lead={`${items.length} de fotografii cu flori de mină. Alegeți un mineral sau mina din care provine.`} />
      <section className="section wrap">
        <h2 className="sr">Fotografii</h2>
        <Gallery items={items} />
        <p className="muted source">Sursa: <Ext href={source}>galeria oficială</Ext></p>
      </section>
    </>
  )
}
