import { Books, PageHead } from '@/components/Parts'
import { getPublications } from '@/site/data'
import { EMAIL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('publicatii')

export default async function Page() {
  const { annual, catalogues } = await getPublications()
  return (
    <>
      <PageHead title="Publicații" lead="Anuarul și cataloagele muzeului, gratuite în format PDF." />
      <section className="section wrap" id="anuar">
        <h2>Anuarul „Ethno Marmația”</h2>
        <Books books={annual} />
        <p>Apare anual, cu acces deschis. <span className="nowrap">ISSN 2971-835X</span>. Redactor-șef: prof. Monica Mare. Referenți științifici: acad. Marius Porumb, conf. univ. dr. Delia Suiogan, dr. Teodor Ardelean, dr. Camelia Burghele. Redacția: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </section>
      <section className="section wrap" id="cataloage">
        <h2>Cataloagele „Obiecte cu poveste”</h2>
        <Books books={catalogues} />
        <p><span className="nowrap">ISSN 2971-9623</span>.</p>
      </section>
    </>
  )
}
