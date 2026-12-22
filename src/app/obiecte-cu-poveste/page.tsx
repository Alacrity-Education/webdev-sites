import { ArticleRow, PageHead } from '@/components/Parts'
import { getArticles } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('obiecte-cu-poveste')

export default async function Page() {
  const list = await getArticles('obiecte')
  return (
    <>
      <PageHead title="Obiecte cu poveste" lead="Piese din patrimoniul muzeului, luate pe rând. Articolele se deschid pe site-ul oficial." />
      <section className="section wrap">
        <div className="rows">{list.map((a) => <ArticleRow key={a.id} a={a} />)}</div>
        <p className="actions"><a className="btn btn-line" href="/publicatii#cataloage">Cataloagele „Obiecte cu poveste”, în PDF</a></p>
      </section>
    </>
  )
}
