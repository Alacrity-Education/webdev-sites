import { Ext, PageHead, Photo } from '@/components/Parts'
import { getPhoto } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('catalog-online')
const QULTO = 'https://etnografie-maramures.collections.qulto.ro/online-collection/-/results/init'

export default async function Page() {
  const photo = await getPhoto(10)
  return (
    <>
      <PageHead title="Catalog online" lead="Bunuri culturale din patrimoniul muzeului, cu imagini și fișe descriptive, în catalogul digital Qulto." />
      <section className="section wrap split split-photo">
        <figure><Photo img={photo} eager /></figure>
        <div>
          <h2>Colecții</h2>
          <ul className="plain">
            {['Ceramică', 'Lemn', 'Port popular', 'Obiecte de cult', 'Textile', 'Colecție internațională'].map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p>Puteți căuta avansat și filtra după colecție, tematică, autor sau perioadă.</p>
          <p className="actions"><Ext className="btn" href={QULTO}>Deschideți catalogul</Ext></p>
        </div>
      </section>
    </>
  )
}
