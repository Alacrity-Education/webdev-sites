import { Docs, Ext, PageHead } from '@/components/Parts'
import { getDocuments } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('simpozion')

export default async function Page() {
  const { symposium } = await getDocuments()
  return (
    <>
      <PageHead title="Simpozionul „Patrimoniul Natural”" lead="Simpozion științific național despre geologie, resurse minerale, biodiversitate și arii protejate." />
      <section className="section wrap split">
        <div className="prose">
          <p>Muzeul organizează simpozionul împreună cu universități și cu instituții de mediu. Participă cadre universitare, cercetători, muzeografi și specialiști din toată țara.</p>
          <p>Ediția a VIII-a, din 15 mai 2025, a avut trei sesiuni: geodiversitate, geoconservare și geoeducație; resurse minerale și patrimoniu minier; biodiversitate și arii naturale protejate.</p>
          <p>Ediția a IX-a a avut loc la 14–15 mai 2026, sub egida Comisiei Naționale a României pentru UNESCO.</p>
          <p className="muted source">Sursa: <Ext href="https://www.muzeuminbm.ro/simpozionul-stiintific-national-patrimoniul-natural/">pagina oficială</Ext></p>
        </div>
        <div>
          {symposium.map((s) => <div key={s.year} className="doc-group"><h2>{s.year}</h2><Docs docs={s.docs} /></div>)}
        </div>
      </section>
    </>
  )
}
